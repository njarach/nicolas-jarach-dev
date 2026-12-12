import type { ImageMetadata } from 'astro';

import atelierUtopique from '../assets/atelier-utopique.png';
import jeanLucDelblat from '../assets/jean-luc-delblat.png';
import visuelZaoman from '../assets/visuel-zaoman.svg';
import visuelAlm from '../assets/visuel-alm.svg';
import visuelFormation from '../assets/visuel-formation.svg';
import visuelAvant from '../assets/visuel-avant.svg';

export interface Lien {
	label: string;
	url: string;
}

export interface Experience {
	id: string;
	titre: string;
	periode: string;
	accroche: string; // 1 phrase imagée
	description: string; // 2 à 4 lignes
	points?: string[]; // points détaillés, réservés aux expériences mises en avant
	resultat?: string; // phrase de résultat
	technos: string[];
	visuel: ImageMetadata; // importé depuis src/assets
	alt: string; // texte alternatif obligatoire ('' si le visuel est purement décoratif)
	liens?: Lien[]; // liens sortants (site en ligne, étude de cas…)
	miseEnAvant?: boolean; // carte pleine largeur
}

// Ordre d'affichage = ordre du tableau.
// Pour ajouter une expérience : importer son visuel en haut du fichier, puis ajouter un objet ci-dessous.
export const experiences: Experience[] = [
	{
		id: 'alm-automation',
		titre: 'Application de gestion logistique',
		periode: '09/2022 → 09/2025 · alternance puis freelance',
		accroche: 'L’arrière-boutique d’un e-commerce de plus de 10 000 références.',
		description:
			'Une application interne pour piloter les stocks, les commandes fournisseurs et le recouvrement : conçue, mise en production, puis maintenue pendant trois ans.',
		points: [
			'Stocks, commandes fournisseurs et recouvrement réunis dans le même outil.',
			'Imports de produits et de commandes depuis PrestaShop via son API.',
			'Maintenance et évolutions en production jusqu’en décembre 2025.',
		],
		resultat: 'Des flux automatisés, moins d’erreurs de saisie et une meilleure traçabilité.',
		technos: ['Symfony', 'PHP', 'Doctrine', 'MySQL', 'Twig', 'htmx', 'API PrestaShop'],
		visuel: visuelAlm,
		alt: '',
		liens: [{ label: 'Lire l’étude de cas', url: '/etudes-de-cas/alm-automation/' }],
		miseEnAvant: true,
	},
	{
		id: 'zaoman-studio',
		titre: 'Zaoman Studio',
		periode: 'Mars 2026',
		accroche: 'Faire le tri dans l’IA générative, puis construire ce qui sert vraiment.',
		description: 'Conseils techniques et développement d’outils internes pour le studio.',
		technos: ['Automatisation', 'IA générative'],
		visuel: visuelZaoman,
		alt: '',
	},
	{
		id: 'atelier-utopique',
		titre: 'L’Atelier Utopique',
		periode: '2026 · mission ponctuelle',
		accroche: 'Une vitrine et une boutique pour un atelier de cuir et de coutellerie en Vendée.',
		description:
			'Création et mise en ligne du site, avec boutique en ligne et paiement par carte. Je continue de suivre le projet et d’aider sur le contenu.',
		technos: ['WordPress', 'WooCommerce', 'Stripe'],
		visuel: atelierUtopique,
		alt: 'Page d’accueil du site de L’Atelier Utopique, artisan du cuir et coutelier à Fontenay-le-Comte',
		liens: [
			{ label: 'Voir le site', url: 'https://latelierutopique.fr' },
			{ label: 'Lire l’étude de cas', url: '/etudes-de-cas/atelier-utopique/' },
		],
	},
	{
		id: 'jean-luc-delblat',
		titre: 'Jean-Luc Delblat',
		periode: '2026 · mission ponctuelle',
		accroche: 'Un vieux site de centaines de pages, de Dreamweaver 2010 à WordPress.',
		description:
			'Migration d’un ancien site de plusieurs centaines de pages, réalisé sous Dreamweaver 2010 : reprise du contenu, passage sous WordPress et navigation repensée par type d’œuvre. Je continue de suivre le projet et d’aider sur le contenu.',
		technos: ['WordPress', 'HTML', 'Import de contenu'],
		visuel: jeanLucDelblat,
		alt: 'Page d’accueil du site de Jean-Luc Delblat, écrivain, journaliste et réalisateur',
		liens: [
			{ label: 'Voir le site', url: 'https://jeanlucdelblat.fr/' },
			{ label: 'Lire l’étude de cas', url: '/etudes-de-cas/jean-luc-delblat/' },
		],
	},
	{
		id: 'openclassrooms',
		titre: 'Développeur Conception Logicielle',
		periode: '2025 · OpenClassrooms',
		accroche: 'Une formation accompagnée et basée sur la réalisation de projets techniques.',
		description:
			'Certification professionnelle niveau VI (bac +3/4) : conception UML, un framework MVC écrit à partir de zéro, Symfony, tests PHPUnit et API REST.',
		technos: ['PHP', 'Symfony', 'PHPUnit', 'UML', 'API REST'],
		visuel: visuelFormation,
		alt: '',
	},
	{
		id: 'avant-le-code',
		titre: 'Avant le code',
		periode: '2015 → 2021',
		accroche: 'Droit des affaires, banque, relation client.',
		description:
			'Master 1 en droit des affaires, assistant juridique en procédures collectives, opérations bancaires à la Société Générale, conseiller commercial chez Essilor.',
		technos: ['Droit des affaires', 'Banque', 'Relation client'],
		visuel: visuelAvant,
		alt: '',
	},
];
