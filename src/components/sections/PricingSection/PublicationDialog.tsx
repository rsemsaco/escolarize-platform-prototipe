import * as React from 'react';

const fields = [
    ['Autores', 'Todos os autores'],
    ['Revista', 'Revista'],
    ['Data de Publicação', 'Data de Publicação'],
    ['URL', 'URL'],
    ['Marcador', 'Marcador']
] as const;

export default function PublicationDialog({ item, onClose }: { item: Record<string, string>; onClose: () => void }) {
    const dialogRef = React.useRef<HTMLDialogElement>(null);
    const titleRef = React.useRef<HTMLHeadingElement>(null);
    const titleId = React.useId();

    React.useEffect(() => {
        const dialog = dialogRef.current;
        if (!dialog) return;
        const activeElement = document.activeElement as HTMLElement | null;
        const previousOverflow = document.body.style.overflow;
        dialog.showModal();
        document.body.style.overflow = 'hidden';
        titleRef.current?.focus();

        return () => {
            if (dialog.open) dialog.close();
            document.body.style.overflow = previousOverflow;
            if (activeElement?.isConnected) activeElement.focus();
        };
    }, []);

    return (
        <dialog
            ref={dialogRef}
            className="publication-dialog"
            aria-labelledby={titleId}
            onClose={onClose}
            onClick={(event) => {
                if (event.target === event.currentTarget) event.currentTarget.close();
            }}
        >
            <div className="publication-dialog-panel">
                <header className="publication-dialog-header">
                    <h2 id={titleId} ref={titleRef} tabIndex={-1}>{item['Título do Documento']}</h2>
                    <button
                        type="button"
                        className="search-toolbar-button"
                        onClick={() => dialogRef.current?.close()}
                    >
                        Fechar
                    </button>
                </header>
                <dl className="publication-fields">
                    {fields.map(([label, key]) => (
                        <div key={key}>
                            <dt>{label}</dt>
                            <dd>
                                {key === 'URL' && item.URL ? (
                                    <a href={item.URL} target="_blank" rel="noreferrer">{item.URL}</a>
                                ) : (item[key] || 'N/A')}
                            </dd>
                        </div>
                    ))}
                </dl>
            </div>
        </dialog>
    );
}
