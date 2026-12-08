import * as React from 'react';
import { useState, useEffect, useRef, useId } from 'react';
import { useRouter } from 'next/router';
import classNames from 'classnames';

import { mapStylesToClassNames as mapStyles } from '../../../utils/map-styles-to-class-names';
import { Link, Action } from '../../atoms';
import ImageBlock from '../../blocks/ImageBlock';
import ChevronDownIcon from '../../svgs/chevron-down';
import MenuIcon from '../../svgs/menu';

export default function Header(props) {
    const { colors = 'bg-light-fg-dark', styles = {}, enableAnnotations } = props;
    return (
        <header
            className={classNames(
                'sb-component',
                'sb-component-header',
                colors,
                'relative',
                'shadow-header',
                styles?.self?.margin ? mapStyles({ padding: styles?.self?.margin }) : undefined,
                styles?.self?.padding ? mapStyles({ padding: styles?.self?.padding }) : 'p-4',
                'z-50'
            )}
            {...(enableAnnotations && { 'data-sb-object-id': props?.__metadata?.id })}
        >
            <div className="mx-auto max-w-7xl sb-header-inner">
                <Link href="#main" className="es-skip-link">
                    Ir para o conteúdo
                </Link>
                <nav aria-label="Navegação principal"><HeaderVariants {...props} /></nav>
            </div>
        </header>
    );
}

function HeaderVariants(props) {
    const { variant = 'logo-left-primary-nav-left', ...rest } = props;
    switch (variant) {
        case 'logo-left-primary-nav-centered':
            return <HeaderLogoLeftPrimaryCentered {...rest} />;
        case 'logo-left-primary-nav-right':
            return <HeaderLogoLeftPrimaryRight {...rest} />;
        case 'logo-centered-primary-nav-left':
            return <HeaderLogoCenteredPrimaryLeft {...rest} />;
        case 'logo-centered-primary-nav-centered':
            return <HeaderLogoCenteredPrimaryCentered {...rest} />;
        default:
            return <HeaderLogoLeftPrimaryLeft {...rest} />;
    }
}

function HeaderLogoLeftPrimaryLeft(props) {
    const { title, logo, primaryLinks = [], secondaryLinks = [], colors = 'bg-light-fg-dark', enableAnnotations } = props;
    return (
        <div className="relative flex items-center">
            {(title || logo?.url) && (
                <div className="mr-10">
                    <SiteLogoLink title={title} logo={logo} enableAnnotations={enableAnnotations} />
                </div>
            )}
            {primaryLinks.length > 0 && (
                <ul className="hidden mr-10 gap-x-4 lg:flex lg:items-center" {...(enableAnnotations && { 'data-sb-field-path': 'primaryLinks' })}>
                    <ListOfLinks links={primaryLinks} colors={colors} enableAnnotations={enableAnnotations} />
                </ul>
            )}
            {secondaryLinks.length > 0 && (
                <ul className="hidden ml-auto gap-x-2.5 lg:flex lg:items-center" {...(enableAnnotations && { 'data-sb-field-path': 'secondaryLinks' })}>
                    <ListOfLinks links={secondaryLinks} enableAnnotations={enableAnnotations} />
                </ul>
            )}
            {(primaryLinks.length > 0 || secondaryLinks.length > 0) && <MobileMenu {...props} />}
        </div>
    );
}

function HeaderLogoLeftPrimaryCentered(props) {
    const { title, logo, primaryLinks = [], secondaryLinks = [], colors = 'bg-light-fg-dark', enableAnnotations } = props;
    return (
        <div className="relative flex items-center">
            {(title || logo?.url) && (
                <div className="mr-10">
                    <SiteLogoLink title={title} logo={logo} enableAnnotations={enableAnnotations} />
                </div>
            )}
            {primaryLinks.length > 0 && (
                <ul
                    className="absolute hidden w-auto -translate-x-1/2 -translate-y-1/2 lg:flex lg:items-center gap-x-4 left-1/2 top-1/2"
                    {...(enableAnnotations && { 'data-sb-field-path': 'primaryLinks' })}
                >
                    <ListOfLinks links={primaryLinks} colors={colors} enableAnnotations={enableAnnotations} />
                </ul>
            )}
            {secondaryLinks.length > 0 && (
                <ul className="hidden lg:flex lg:items-center ml-auto gap-x-2.5" {...(enableAnnotations && { 'data-sb-field-path': 'secondaryLinks' })}>
                    <ListOfLinks links={secondaryLinks} enableAnnotations={enableAnnotations} />
                </ul>
            )}
            {(primaryLinks.length > 0 || secondaryLinks.length > 0) && <MobileMenu {...props} />}
        </div>
    );
}

function HeaderLogoLeftPrimaryRight(props) {
    const { title, logo, primaryLinks = [], secondaryLinks = [], colors = 'bg-light-fg-dark', enableAnnotations } = props;
    return (
        <div className="relative flex items-center">
            {(title || logo?.url) && (
                <div className="mr-10">
                    <SiteLogoLink title={title} logo={logo} enableAnnotations={enableAnnotations} />
                </div>
            )}
            {primaryLinks.length > 0 && (
                <ul className="hidden ml-auto lg:flex lg:items-center gap-x-4" {...(enableAnnotations && { 'data-sb-field-path': 'primaryLinks' })}>
                    <ListOfLinks links={primaryLinks} colors={colors} enableAnnotations={enableAnnotations} />
                </ul>
            )}
            {secondaryLinks.length > 0 && (
                <ul
                    className={classNames('hidden', 'lg:flex', 'lg:items-center', 'gap-x-2.5', primaryLinks.length > 0 ? 'ml-10' : 'ml-auto')}
                    {...(enableAnnotations && { 'data-sb-field-path': 'secondaryLinks' })}
                >
                    <ListOfLinks links={secondaryLinks} enableAnnotations={enableAnnotations} />
                </ul>
            )}
            {(primaryLinks.length > 0 || secondaryLinks.length > 0) && <MobileMenu {...props} />}
        </div>
    );
}

function HeaderLogoCenteredPrimaryLeft(props) {
    const { title, logo, primaryLinks = [], secondaryLinks = [], colors = 'bg-light-fg-dark', enableAnnotations } = props;
    return (
        <div className="relative flex items-center">
            {(title || logo?.url) && (
                <div className="mr-10 lg:mr-0 lg:absolute lg:top-1/2 lg:left-1/2 lg:-translate-y-1/2 lg:-translate-x-1/2">
                    <SiteLogoLink title={title} logo={logo} enableAnnotations={enableAnnotations} />
                </div>
            )}
            {primaryLinks.length > 0 && (
                <ul className="hidden lg:flex lg:items-center gap-x-4" {...(enableAnnotations && { 'data-sb-field-path': 'primaryLinks' })}>
                    <ListOfLinks links={primaryLinks} colors={colors} enableAnnotations={enableAnnotations} />
                </ul>
            )}
            {secondaryLinks.length > 0 && (
                <ul className="hidden lg:flex lg:items-center ml-auto gap-x-2.5" {...(enableAnnotations && { 'data-sb-field-path': 'secondaryLinks' })}>
                    <ListOfLinks links={secondaryLinks} enableAnnotations={enableAnnotations} />
                </ul>
            )}
            {(primaryLinks.length > 0 || secondaryLinks.length > 0) && <MobileMenu {...props} />}
        </div>
    );
}

function HeaderLogoCenteredPrimaryCentered(props) {
    const { title, logo, primaryLinks = [], secondaryLinks = [], colors = 'bg-light-fg-dark', enableAnnotations } = props;
    return (
        <>
            <div className="relative flex items-center">
                {(title || logo?.url) && (
                    <div className="mr-10 lg:mr-0 lg:absolute lg:top-1/2 lg:left-1/2 lg:-translate-y-1/2 lg:-translate-x-1/2">
                        <SiteLogoLink title={title} logo={logo} enableAnnotations={enableAnnotations} />
                    </div>
                )}
                {secondaryLinks.length > 0 && (
                    <ul className="hidden lg:flex lg:items-center gap-x-2.5 ml-auto" {...(enableAnnotations && { 'data-sb-field-path': 'secondaryLinks' })}>
                        <ListOfLinks links={secondaryLinks} enableAnnotations={enableAnnotations} />
                    </ul>
                )}
                {(primaryLinks.length > 0 || secondaryLinks.length > 0) && <MobileMenu {...props} />}
            </div>
            {primaryLinks.length > 0 && (
                <ul
                    className="hidden mt-4 lg:flex lg:items-center lg:justify-center gap-x-4"
                    {...(enableAnnotations && { 'data-sb-field-path': 'primaryLinks' })}
                >
                    <ListOfLinks links={primaryLinks} colors={colors} enableAnnotations={enableAnnotations} />
                </ul>
            )}
        </>
    );
}

function MobileMenu(props) {
    const { primaryLinks = [], secondaryLinks = [], enableAnnotations } = props;
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const trigger = useRef<HTMLButtonElement>(null);
    const menuId = useId();
    const router = useRouter();

    useEffect(() => {
        const close = () => setIsMenuOpen(false);
        router.events.on('routeChangeStart', close);
        router.events.on('hashChangeStart', close);
        return () => {
            router.events.off('routeChangeStart', close);
            router.events.off('hashChangeStart', close);
        };
    }, [router.events]);

    return (
        <div className="ml-auto lg:hidden" onKeyDown={(event) => {
            if (isMenuOpen && event.key === 'Escape' && !event.defaultPrevented) {
                setIsMenuOpen(false);
                trigger.current?.focus();
            }
        }}>
            <button
                type="button"
                ref={trigger}
                aria-expanded={isMenuOpen}
                aria-controls={menuId}
                className="sb-mobile-menu-button"
                onClick={() => setIsMenuOpen((open) => !open)}
            >
                <MenuIcon className="w-5 h-5 fill-current" />
                <span>Menu</span>
            </button>
            <div className="sb-mobile-menu-panel" id={menuId} hidden={!isMenuOpen}>
                {primaryLinks.length > 0 && (
                    <ul {...(enableAnnotations && { 'data-sb-field-path': 'primaryLinks' })}>
                        <ListOfLinks links={primaryLinks} enableAnnotations={enableAnnotations} />
                    </ul>
                )}
                {secondaryLinks.length > 0 && (
                    <ul {...(enableAnnotations && { 'data-sb-field-path': 'secondaryLinks' })}>
                        <ListOfLinks links={secondaryLinks} enableAnnotations={enableAnnotations} />
                    </ul>
                )}
            </div>
        </div>
    );
}

function SiteLogoLink({ title, logo, enableAnnotations }) {
    return (
        <Link href="/" className="es-header-logo">
            {logo && <ImageBlock {...logo} {...(enableAnnotations && { 'data-sb-field-path': 'logo' })} />}
            {title && (
                <span className="h4" {...(enableAnnotations && { 'data-sb-field-path': 'title' })}>
                    {title}
                </span>
            )}
        </Link>
    );
}

function ListOfLinks({ links = [], enableAnnotations }: { links: any[]; enableAnnotations?: boolean; colors?: string }) {
    return (
        <>
            {links.map((link, index) => {
                const fieldPath = enableAnnotations ? `.${index}` : undefined;
                return link.__metadata?.modelName === 'SubNav' ? (
                    <LinkWithSubnav key={index} link={link} fieldPath={fieldPath} />
                ) : (
                    <li key={index}><NavAction link={link} fieldPath={fieldPath} /></li>
                );
            })}
        </>
    );
}

function isCurrentPath(path: string, url: string) {
    const current = path.split(/[?#]/)[0].replace(/\/$/, '') || '/';
    return current === url || (url !== '/' && current.startsWith(`${url}/`));
}

function NavAction({ link, fieldPath }) {
    const { asPath } = useRouter();
    return (
        <Action
            {...link}
            className="es-nav-link"
            aria-current={isCurrentPath(asPath, link.url) ? 'page' : undefined}
            {...(fieldPath && { 'data-sb-field-path': fieldPath })}
        />
    );
}

function LinkWithSubnav({ link, fieldPath }) {
    const [open, setOpen] = useState(false);
    const trigger = useRef<HTMLButtonElement>(null);
    const item = useRef<HTMLLIElement>(null);
    const menuId = useId();
    const router = useRouter();
    const links = link.links ?? [];

    useEffect(() => {
        if (!open) return;
        const close = () => setOpen(false);
        const closeOutside = (event: PointerEvent) => {
            if (!item.current?.contains(event.target as Node)) close();
        };
        router.events.on('routeChangeStart', close);
        document.addEventListener('pointerdown', closeOutside);
        return () => {
            router.events.off('routeChangeStart', close);
            document.removeEventListener('pointerdown', closeOutside);
        };
    }, [open, router.events]);

    return (
        <li ref={item} className="relative" data-sb-field-path={fieldPath}
            onBlur={(event) => {
                if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
            }}
            onKeyDown={(event) => {
                if (event.key === 'Escape' && open) {
                    event.preventDefault();
                    setOpen(false);
                    trigger.current?.focus();
                }
            }}
        >
            <button
                ref={trigger}
                type="button"
                aria-expanded={open}
                aria-controls={menuId}
                onClick={() => setOpen((previous) => !previous)}
                className={classNames('es-nav-link', 'es-nav-banks', {
                    'es-nav-section-active': links.some((item) => isCurrentPath(router.asPath, item.url))
                })}
            >
                <span {...(fieldPath && { 'data-sb-field-path': '.label' })}>{link.label}</span>
                <ChevronDownIcon className={classNames('fill-current h-4 w-4', open && 'rotate-180')} />
            </button>
            <ul className="es-nav-submenu" id={menuId} hidden={!open} {...(fieldPath && { 'data-sb-field-path': '.links' })}>
                {links.map((item, index) => (
                    <li key={item.url}><NavAction link={item} fieldPath={fieldPath ? `.${index}` : undefined} /></li>
                ))}
            </ul>
        </li>
    );
}
