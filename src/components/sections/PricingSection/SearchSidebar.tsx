import * as React from 'react';

interface SearchSidebarProps {
  results: any[];
  years: string[];
  magazines: string[];
  tags: string[];
  onFilterChange: (filterType: string, value: string) => void;
  selectedFilters: {
    year: string;
    magazine: string;
    tag: string;
  };
}

export default function SearchSidebar({
  results,
  years,
  magazines,
  tags,
  onFilterChange,
  selectedFilters
}: SearchSidebarProps) {
  const [expanded, setExpanded] = React.useState(false);
  const filterId = React.useId();

  return (
    <aside className="search-sidebar" aria-label="Filtros e contagem">
      <p className="sidebar-count" role="status">
        <strong>{results.length}</strong> {results.length === 1 ? 'artigo encontrado' : 'artigos encontrados'}
      </p>
      <button
        type="button"
        className="search-toolbar-button filter-toggle"
        aria-expanded={expanded}
        aria-controls={filterId}
        onClick={() => setExpanded((open) => !open)}
      >
        {expanded ? 'Ocultar filtros' : 'Mostrar filtros'}
      </button>
      <div id={filterId} className="filter-panel" data-expanded={expanded}>
        <fieldset className="sidebar-section">
          <legend className="sidebar-subtitle">Data de Publicação</legend>
          <div className="filter-group">
            <label className="filter-option">
              <input
                type="radio"
                name="year"
                value=""
                checked={selectedFilters.year === ''}
                onChange={(e) => onFilterChange('year', e.target.value)}
              />
              <span>Todos os anos</span>
            </label>
            {years.map((year) => (
              <label key={year} className="filter-option">
                <input
                  type="radio"
                  name="year"
                  value={year}
                  checked={selectedFilters.year === year}
                  onChange={(e) => onFilterChange('year', e.target.value)}
                />
                <span>{year}</span>
              </label>
            ))}
          </div>
        </fieldset>

        <fieldset className="sidebar-section">
          <legend className="sidebar-subtitle">Revista</legend>
          <div className="filter-group">
            <label className="filter-option">
              <input
                type="checkbox"
                value=""
                checked={selectedFilters.magazine === ''}
                onChange={(e) => onFilterChange('magazine', '')}
              />
              <span>Todas</span>
            </label>
            {magazines.map((mag) => (
              <label key={mag} className="filter-option">
                <input
                  type="checkbox"
                  value={mag}
                  checked={selectedFilters.magazine === mag}
                  onChange={() => onFilterChange('magazine', selectedFilters.magazine === mag ? '' : mag)}
                />
                <span>{mag}</span>
              </label>
            ))}
          </div>
        </fieldset>

        <fieldset className="sidebar-section">
          <legend className="sidebar-subtitle">Marcador</legend>
          <div className="filter-group">
            <label className="filter-option">
              <input
                type="checkbox"
                value=""
                checked={selectedFilters.tag === ''}
                onChange={(e) => onFilterChange('tag', '')}
              />
              <span>Todos</span>
            </label>
            {tags.map((tag) => (
              <label key={tag} className="filter-option">
                <input
                  type="checkbox"
                  value={tag}
                  checked={selectedFilters.tag === tag}
                  onChange={() => onFilterChange('tag', selectedFilters.tag === tag ? '' : tag)}
                />
                <span>{tag}</span>
              </label>
            ))}
          </div>
        </fieldset>

        {(selectedFilters.year || selectedFilters.magazine || selectedFilters.tag) && (
          <button
            type="button"
            className="filter-clear-button"
            onClick={() => {
              onFilterChange('year', '');
              onFilterChange('magazine', '');
              onFilterChange('tag', '');
            }}
          >
            Limpar filtros
          </button>
        )}
      </div>
    </aside>
  );
}
