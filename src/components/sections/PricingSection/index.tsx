import * as React from 'react';
import classNames from 'classnames';
import Markdown from 'markdown-to-jsx';

import { mapStylesToClassNames as mapStyles } from '../../../utils/map-styles-to-class-names';
import { getDataAttrs } from '../../../utils/get-data-attrs';
import Section from '../Section';
import TitleBlock from '../../blocks/TitleBlock';
import ImageBlock from '../../blocks/ImageBlock';
import { Action, Badge } from '../../atoms';
import SearchSidebar from './SearchSidebar';
import PublicationDialog from './PublicationDialog';

// 🔑 Firebase
import { db } from '../../../utils/firebaseConfig';
import { collection, getDocs } from 'firebase/firestore';

export default function PricingSection(props: any) {
  const { elementId, colors, backgroundImage, badge, title, headingTag, subtitle, plans = [], styles = {}, enableAnnotations } = props;

  // 🔎 Estados da busca
  const [queryText, setQueryText] = React.useState('');
  const [field, setField] = React.useState('all');
  const [results, setResults] = React.useState<any[]>([]);
  const [loading, setLoading] = React.useState(false);
  const [hasSearched, setHasSearched] = React.useState(false);
  const [searchError, setSearchError] = React.useState(false);
  const [selectedItem, setSelectedItem] = React.useState<any>(null);
  const [selectedFilters, setSelectedFilters] = React.useState({
    year: '',
    magazine: '',
    tag: ''
  });

  const getPublicationYear = React.useCallback((value: unknown) => {
    if (!value) return '';
    const match = String(value).match(/\b(19|20)\d{2}\b/);
    return match ? match[0] : '';
  }, []);

  const years = React.useMemo(
    () =>
      Array.from(new Set(results.map((item) => getPublicationYear(item['Data de Publicação'])).filter(Boolean))).sort((a, b) =>
        b.localeCompare(a)
      ),
    [results, getPublicationYear]
  );

  const magazines = React.useMemo(
    () =>
      Array.from(
        new Set(
          results
            .map((item) => String(item['Revista'] || '').trim())
            .filter(Boolean)
        )
      ).sort((a, b) => a.localeCompare(b, 'pt-BR')),
    [results]
  );

  const tags = React.useMemo(
    () =>
      Array.from(
        new Set(
          results
            .flatMap((item) => String(item['Marcador'] || '').split(/[;,|]/))
            .map((tag) => tag.trim())
            .filter(Boolean)
        )
      ).sort((a, b) => a.localeCompare(b, 'pt-BR')),
    [results]
  );

  const filteredResults = React.useMemo(() => {
    return results.filter((item) => {
      const matchesYear = !selectedFilters.year || getPublicationYear(item['Data de Publicação']) === selectedFilters.year;
      const matchesMagazine =
        !selectedFilters.magazine || String(item['Revista'] || '').trim() === selectedFilters.magazine;
      const itemTags = String(item['Marcador'] || '')
        .split(/[;,|]/)
        .map((tag) => tag.trim());
      const matchesTag = !selectedFilters.tag || itemTags.includes(selectedFilters.tag);

      return matchesYear && matchesMagazine && matchesTag;
    });
  }, [results, selectedFilters, getPublicationYear]);

  const handleFilterChange = (filterType: string, value: string) => {
    setSelectedFilters((current) => ({
      ...current,
      [filterType]: value
    }));
  };

  // 🔍 Função de busca no Firestore
  const handleSearch = async () => {
    if (!queryText.trim() || loading) return;
    setHasSearched(true);
    setSearchError(false);
    setLoading(true);

    try {
      const firebaseCollection = props.firebaseCollection || 'Artigos_Brasil';
      const colRef = collection(db, firebaseCollection);
      const snapshot = await getDocs(colRef);

      const allData: any[] = [];
      snapshot.forEach((doc) => allData.push(doc.data()));

      const lowerQuery = queryText.toLowerCase();

      const filtered = allData.filter((item) => {
        if (field === 'all') {
          return (
            item['Título do Documento']?.toLowerCase().includes(lowerQuery) ||
            item['Todos os autores']?.toLowerCase().includes(lowerQuery) ||
            item['Marcador']?.toLowerCase().includes(lowerQuery)
          );
        } else {
          return item[field]?.toLowerCase().includes(lowerQuery);
        }
      });

      setResults(filtered);
      setSelectedFilters({ year: '', magazine: '', tag: '' });
    } catch (error) {
      console.error('Erro ao buscar no Firebase:', error);
      setSearchError(true);
      setResults([]);
    }

    setLoading(false);
  };

  // 📤 Exportar CSV
  const exportCSV = () => {
    if (!filteredResults.length) return alert('Nenhum dado para exportar.');
    const headers = ['Título do Documento','Todos os autores','Revista','Data de Publicação','URL','Marcador'];
    let csvContent = "data:text/csv;charset=utf-8," + headers.join(",") + "\r\n";
    filteredResults.forEach(row => {
      csvContent += headers.map(h => `"${row[h] || ''}"`).join(",") + "\r\n";
    });
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `escolarize_busca.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <Section
      elementId={elementId}
      className="sb-component-pricing-section"
      colors={colors}
      backgroundImage={backgroundImage}
      styles={styles?.self}
      {...getDataAttrs(props)}
    >
      <div className={classNames('w-full', 'flex', 'flex-col', mapStyles({ alignItems: styles?.self?.justifyContent ?? 'flex-start' }))}>

        <div className="es-database-intro es-organic">
          {badge && <Badge {...badge} {...(enableAnnotations && { 'data-sb-field-path': '.badge' })} />}
          {title && (
            <TitleBlock
              {...title}
              as={headingTag}
              {...(enableAnnotations && { 'data-sb-field-path': '.title' })}
            />
          )}
          {subtitle && (
            <p className="es-database-subtitle" {...(enableAnnotations && { 'data-sb-field-path': '.subtitle' })}>
              {subtitle}
            </p>
          )}

          <form
            role="search"
            aria-label="Consultar acervo"
            className="search-toolbar"
            onSubmit={(event) => {
              event.preventDefault();
              void handleSearch();
            }}
          >
            <select
              aria-label="Campo de pesquisa"
              value={field}
              onChange={(event) => setField(event.target.value)}
              className="search-toolbar-select"
            >
              <option value="all">Todos os campos</option>
              <option value="Todos os autores">Autores</option>
              <option value="Título do Documento">Título</option>
              <option value="Marcador">Marcador</option>
            </select>
            <input
              type="search"
              aria-label="Termo de pesquisa"
              placeholder="Digite sua pesquisa..."
              value={queryText}
              onChange={(event) => setQueryText(event.target.value)}
              className="search-toolbar-input"
            />
            <button type="submit" disabled={loading} className="search-toolbar-button search-toolbar-button-primary">
              Pesquisar
            </button>
            <button type="button" onClick={exportCSV} className="search-toolbar-button">
              Exportar CSV
            </button>
          </form>
        </div>

        <div className="search-announcement" role="status">
          {loading && <p className="search-loading">Carregando publicações…</p>}
          {!loading && searchError && <p className="search-error">A consulta encontrou um erro. Tente novamente.</p>}
          {!loading && hasSearched && !searchError && !results.length && (
            <p className="search-empty">Nenhum resultado encontrado.</p>
          )}
        </div>

        {!loading && results.length > 0 && (
          <div className="search-results-container">
            <SearchSidebar
              results={filteredResults}
              years={years}
              magazines={magazines}
              tags={tags}
              onFilterChange={handleFilterChange}
              selectedFilters={selectedFilters}
            />

            <div className="search-results-main">
              {!filteredResults.length && (
                <p className="search-empty" role="status">Nenhum artigo corresponde aos filtros selecionados.</p>
              )}

              {filteredResults.map((item, index) => (
                <article key={index} className="search-result-item">
                  <h3 className="search-result-title">
                    <button type="button" onClick={() => setSelectedItem(item)}>
                      {item['Título do Documento']}
                    </button>
                  </h3>
                  <p className="search-result-authors">{item['Todos os autores']}</p>
                  <p className="search-result-meta">
                    <span>{item['Revista']}</span>
                    {item['Data de Publicação'] && <span className="search-result-date">{item['Data de Publicação']}</span>}
                  </p>
                </article>
              ))}
            </div>
          </div>
        )}

        {selectedItem && <PublicationDialog item={selectedItem} onClose={() => setSelectedItem(null)} />}

        {/* Planos originais */}
        {plans.length > 0 && (
          <div className={classNames('w-full', 'es-database-resources', { 'mt-12': !!(badge?.label || title?.text || subtitle) })}>
            <div
              className={classNames(
                'grid gap-5 md:grid-cols-3'
              )}
              {...(enableAnnotations && { 'data-sb-field-path': '.plans' })}
            >
              {plans.map((plan: any, index: number) => (
                <div
                  key={index}
                  className="min-w-0"
                >
                  <PricingPlan {...plan} hasSectionTitle={!!title?.text} {...(enableAnnotations && { 'data-sb-field-path': `.${index}` })} />
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </Section>
  );
}

function PricingPlan(props: any) {
  const { elementId, title, price, details, description, features = [], image, actions = [], colors = 'bg-light-fg-dark', styles = {}, hasSectionTitle } = props;
  const fieldPath = props['data-sb-field-path'];
  const TitleTag: any = hasSectionTitle ? 'h3' : 'h2';

  return (
    <div
      id={elementId}
      className={classNames(
        'sb-card',
        'es-database-resource',
        'h-full',
        colors,
        styles?.self?.margin ? mapStyles({ margin: styles?.self?.margin }) : undefined,
        styles?.self?.borderWidth && styles?.self?.borderWidth !== 0 && styles?.self?.borderStyle !== 'none'
          ? mapStyles({
              borderWidth: styles?.self?.borderWidth,
              borderStyle: styles?.self?.borderStyle,
              borderColor: styles?.self?.borderColor ?? 'border-primary'
            })
          : undefined,
        styles?.self?.borderRadius ? mapStyles({ borderRadius: styles?.self?.borderRadius }) : undefined,
        styles?.self?.textAlign ? mapStyles({ textAlign: styles?.self?.textAlign }) : undefined,
        'overflow-hidden',
        'flex',
        'flex-col'
      )}
      data-sb-field-path={fieldPath}
    >
      {image?.url && (
        <ImageBlock
          {...image}
          className={classNames('flex', mapStyles({ justifyContent: styles?.self?.justifyContent ?? 'flex-start' }))}
          {...(fieldPath && { 'data-sb-field-path': '.image' })}
        />
      )}
      {(title || price || details || description || features.length > 0 || actions.length > 0) && (
        <div
          id={elementId}
          className={classNames('grow', 'flex', 'flex-col', styles?.self?.padding ? mapStyles({ padding: styles?.self?.padding }) : undefined)}
        >
          {title && (
            <TitleTag
              className="text-xl font-semibold normal-case tracking-normal no-underline"
              {...(fieldPath && { 'data-sb-field-path': '.title' })}
            >
              {title}
            </TitleTag>
          )}
          {(price || details) && (
            <div className={classNames({ 'mt-6': title })}>
              {price && (
                <div className="text-4xl sm:text-6xl font-medium" {...(fieldPath && { 'data-sb-field-path': '.price' })}>
                  {price}
                </div>
              )}
              {details && (
                <div
                  className={classNames('text-sm', 'font-medium', { 'mt-2': title })}
                  {...(fieldPath && { 'data-sb-field-path': '.details' })}
                >
                  {details}
                </div>
              )}
            </div>
          )}
          {description && (
            <Markdown
              options={{ forceBlock: true, forceWrapper: true }}
              className={classNames('sb-markdown', { 'mt-10': title || price || details })}
              {...(fieldPath && { 'data-sb-field-path': '.description' })}
            >
              {description}
            </Markdown>
          )}
          {features.length > 0 && (
            <ul
              className={classNames('list-disc', 'list-inside', 'text-sm', 'space-y-2', {
                'mt-4': description,
                'mt-10': !description && (title || price || details)
              })}
              {...(fieldPath && { 'data-sb-field-path': '.features' })}
            >
              {features.map((bullet: string, index: number) => (
                <li key={index} {...(fieldPath && { 'data-sb-field-path': `.${index}` })}>
                  {bullet}
                </li>
              ))}
            </ul>
          )}
          {actions.length > 0 && (
            <div
              className={classNames(
                'flex',
                'flex-wrap',
                mapStyles({ justifyContent: styles?.self?.justifyContent ?? 'flex-start' }),
                'items-center',
                'gap-4',
                {
                  'mt-auto pt-12': title || price || details || description || features.length > 0
                }
              )}
              {...(fieldPath && { 'data-sb-field-path': '.actions' })}
            >
              {actions.map((action: any, index: number) => (
                <Action key={index} {...action} className="lg:whitespace-nowrap" {...(fieldPath && { 'data-sb-field-path': `.${index}` })} />
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
