import {
    SDSGovernmentHeader,
    SDSMinistryHeader,
    SDSGovernmentFooter,
    SDSHero,
    SDSServiceBanner,
    SDSOfficialNotice,
    SDSBreadcrumb,
    SDSNavigation,
    SDSMegaMenu,
    SDSSearch,
    SDSPagination
} from "../dist/sds/portal";
import { getStoryFactory } from "./getStory";

const sectionName = "SDS";

export default {};

const header = getStoryFactory({
    sectionName,
    "wrappedComponent": { SDSGovernmentHeader },
    "disabledProps": ["lang", "darkMode"]
});
export const SDSGovernmentHeaderStory = header.getStory(
    {
        "organization": "Ministère de la Défense",
        "children": <SDSNavigationMock />
    },
    { "description": "En-tête institutionnel collant avec identité et navigation." }
);

const ministry = getStoryFactory({
    sectionName,
    "wrappedComponent": { SDSMinistryHeader },
    "disabledProps": ["lang", "darkMode"]
});
export const SDSMinistryHeaderStory = ministry.getStory(
    {
        "organization": "Ministère de la Justice"
    },
    { "description": "Bandeau ministère compact, pour les pages intérieures." }
);

const footer = getStoryFactory({
    sectionName,
    "wrappedComponent": { SDSGovernmentFooter },
    "disabledProps": ["lang", "darkMode"]
});
export const SDSGovernmentFooterStory = footer.getStory(
    {
        "organization": "Ministère de la Défense",
        "columns": [
            {
                "title": "Le ministère",
                "links": [
                    { "label": "Présentation", "href": "#" },
                    { "label": "Organisation", "href": "#" }
                ]
            },
            { "title": "Démarches", "links": [{ "label": "Formulaires", "href": "#" }] }
        ],
        "bottomLinks": [
            { "label": "Mentions légales", "href": "#" },
            { "label": "Confidentialité", "href": "#" }
        ]
    },
    { "description": "Pied de page institutionnel avec colonnes de liens et barre inférieure." }
);

const hero = getStoryFactory({
    sectionName,
    "wrappedComponent": { SDSHero },
    "disabledProps": ["lang", "darkMode"]
});
export const SDSHeroStory = hero.getStory(
    {
        "kicker": "Portail officiel",
        "title": "Ministère de la Défense",
        "subtitle": "Official services of Sky Genesis Enterprise.",
        "actions": <button>Découvrir</button>
    },
    { "description": "Bannière héro avec sur-titre, titre, sous-titre et actions." }
);

export const SDSHeroShowcaseStory = hero.getStory(
    {
        "variant": "showcase",
        "title": "Cloud infrastructure. Boundaries you can verify.",
        "subtitle":
            "Compute, storage, networking and platform services on infrastructure operated by Sky Genesis Enterprise.",
        "actions": <a href="#products">Explore products →</a>
    },
    {
        "description":
            "Variante showcase : carte promotionnelle centrée sur un dégradé bleu, pour une offre produit ou une campagne."
    }
);

const editorialPlaceholder = (label: string, color: string) =>
    `<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 800 450\"><rect width=\"800\" height=\"450\" fill=\"${color}\"/><text x=\"50%\" y=\"50%\" dominant-baseline=\"middle\" text-anchor=\"middle\" fill=\"#ffffff\" font-family=\"Arial, sans-serif\" font-size=\"32\" font-weight=\"700\">${label}</text></svg>`;
const editorialImage = (label: string, color: string) =>
    `data:image/svg+xml;charset=utf-8,${encodeURIComponent(editorialPlaceholder(label, color))}`;

export const SDSHeroEditorialStory = hero.getStory(
    {
        "variant": "editorial",
        "kicker": "À la une",
        "title": "IA, cybersécurité : 5 métiers d'avenir et les formations pour y accéder",
        "subtitle":
            "Empêcher une cyberattaque de paralyser un hôpital, créer une intelligence artificielle capable de détecter des maladies : découvrez cinq professions aux débouchés prometteurs.",
        "image": {
            "src": editorialImage("À la une", "#1f3fae"),
            "alt": "Illustration de l'article à la une"
        },
        "items": [
            {
                "category": "Finances publiques",
                "title": "Le Premier ministre défend le PLFSS et le PLF 2027",
                "href": "#",
                "image": {
                    "src": editorialImage("Finances", "#9f1239"),
                    "alt": ""
                }
            },
            {
                "category": "Croissance",
                "title": "Économie : comment accompagner les entreprises françaises",
                "href": "#",
                "image": {
                    "src": editorialImage("Économie", "#b45309"),
                    "alt": ""
                }
            },
            {
                "category": "Santé publique",
                "title": "Agora : santé mentale des jeunes, comment faire face à la peur de l'avenir ?",
                "href": "#",
                "image": {
                    "src": editorialImage("Santé", "#0f766e"),
                    "alt": ""
                }
            }
        ],
        "asideAction": <a href="#actualites">Voir toute l'actualité</a>
    },
    {
        "description":
            "Variante editorial : article principal avec grand visuel, titre et chapô, colonne latérale d'actualités et bouton de lien."
    }
);

const banner = getStoryFactory({
    sectionName,
    "wrappedComponent": { SDSServiceBanner },
    "disabledProps": ["lang", "darkMode"]
});
export const SDSServiceBannerStory = banner.getStory(
    {
        "tone": "warning",
        "title": "Maintenance",
        "children": "Le service sera indisponible de 22h à 2h."
    },
    { "description": "Bannière d'état du service (info, succès, avertissement, danger)." }
);

const notice = getStoryFactory({
    sectionName,
    "wrappedComponent": { SDSOfficialNotice },
    "disabledProps": ["lang", "darkMode"]
});
export const SDSOfficialNoticeStory = notice.getStory(
    {
        "children": "Sky Genesis Enterprise — official site"
    },
    { "description": "Bandeau de mention officielle." }
);

const breadcrumb = getStoryFactory({
    sectionName,
    "wrappedComponent": { SDSBreadcrumb },
    "disabledProps": ["lang", "darkMode"]
});
export const SDSBreadcrumbStory = breadcrumb.getStory(
    {
        "items": [
            { "label": "Accueil", "href": "#" },
            { "label": "Services", "href": "#" },
            { "label": "Page actuelle" }
        ]
    },
    { "description": "Fil d'Ariane sémantique (dernier élément = page courante)." }
);

const nav = getStoryFactory({
    sectionName,
    "wrappedComponent": { SDSNavigation },
    "disabledProps": ["lang", "darkMode"]
});
export const SDSNavigationStory = nav.getStory(
    {
        "items": [
            { "label": "Accueil", "href": "#", "active": true },
            { "label": "Démarches", "href": "#" },
            { "label": "Actualités", "href": "#" }
        ]
    },
    { "description": "Barre de navigation horizontale, élément actif marqué." }
);

const megaMenu = getStoryFactory({
    sectionName,
    "wrappedComponent": { SDSMegaMenu },
    "disabledProps": ["lang", "darkMode"]
});
export const SDSMegaMenuStory = megaMenu.getStory(
    {
        "label": "Démarches",
        "columns": [
            {
                "title": "Scolarité",
                "links": [
                    { "label": "Bourses", "href": "#" },
                    { "label": "Inscription", "href": "#" }
                ]
            },
            { "title": "Emploi", "links": [{ "label": "Offres", "href": "#" }] }
        ]
    },
    {
        "description":
            "Menu déroulant large accessible au clavier (Enter/Échap), replié en statique sur mobile."
    }
);

const search = getStoryFactory({
    sectionName,
    "wrappedComponent": { SDSSearch },
    "disabledProps": ["lang", "darkMode"]
});
export const SDSSearchStory = search.getStory(
    {
        "placeholder": "Rechercher une démarche"
    },
    { "description": "Formulaire de recherche accessible (champ + bouton)." }
);

const pagination = getStoryFactory({
    sectionName,
    "wrappedComponent": { SDSPagination },
    "disabledProps": ["lang", "darkMode"]
});
export const SDSPaginationStory = pagination.getStory(
    {
        "currentPage": 5,
        "pageCount": 12
    },
    { "description": "Pagination avec numéros, ellipses et contrôles précédent/suivant." }
);

function SDSNavigationMock() {
    return (
        <nav aria-label="Navigation principale">
            <a href="#" style={{ "marginInline": "0.5rem" }}>
                Accueil
            </a>
            <a href="#" style={{ "marginInline": "0.5rem" }}>
                Démarches
            </a>
            <a href="#" style={{ "marginInline": "0.5rem" }}>
                Actualités
            </a>
        </nav>
    );
}
