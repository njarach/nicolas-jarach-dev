import type { ImageMetadata } from 'astro';

import atelierUtopique from '../assets/atelier-utopique.png';
import jeanLucDelblat from '../assets/jean-luc-delblat.png';
import visuelZaoman from '../assets/visuel-zaoman.svg';
import visuelAlm from '../assets/visuel-alm.svg';
import visuelFormation from '../assets/visuel-formation.svg';
import visuelAvant from '../assets/visuel-avant.svg';

export interface Experience {
	id: string;
	titre: string;
	periode: string;
	accroche: string; // 1 phrase imagée
	description: string; // 2 à 4 lignes
	technos: string[];
	visuel: ImageMetadata; // importé depuis src/assets
	alt: string; // texte alternatif obligatoire ('' si le visuel est purement décoratif)
}

// Ordre d'affichage = ordre du tableau.
// Pour ajouter une expérience : importer son visuel en haut du fichier, puis ajouter un objet ci-dessous.
export const experiences: Experience[] = [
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
	},
	{
		id: 'jean-luc-delblat',
		titre: 'Jean-Luc Delblat',
		periode: '2026 · mission ponctuelle',
		accroche: 'Le site d’un grand reporter : des années de reportages, de livres et de documentaires, rangés pour qu’on s’y retrouve.',
		description:
			'Mise en ligne du site sous WordPress pour l’écrivain et auteur-réalisateur de JLD Productions. Je continue de suivre le projet et d’aider sur le contenu.',
		technos: ['WordPress'],
		visuel: jeanLucDelblat,
		alt: 'Page d’accueil du site de Jean-Luc Delblat, écrivain, grand reporter et auteur-réalisateur',
	},
	{
		id: 'zaoman-studio',
		titre: 'Zaoman Studio',
		periode: 'Mars 2026',
		accroche: 'Faire le tri dans l’IA générative, puis construire ce qui sert vraiment.',
		description: 'Conseils techniques sur les IA génératives et développement d’outils pour le studio.',
		technos: ['IA générative'],
		visuel: visuelZaoman,
		alt: '',
	},
	{
		id: 'alm-automation',
		titre: 'ALM Automation',
		periode: '09/2022 → 09/2025 · alternance, puis freelance',
		accroche: 'L’arrière-boutique d’un e-commerce de plus de 10 000 références.',
		description:
			'Conception, développement, déploiement et maintenance d’une application de gestion logistique : stocks, commandes fournisseurs, recouvrement, imports depuis PrestaShop. Résultat : des flux automatisés, moins d’erreurs et une meilleure traçabilité. Maintenance assurée jusqu’en décembre 2025.',
		technos: ['Symfony', 'PHP', 'Doctrine ORM', 'MySQL', 'API PrestaShop', 'htmx', 'Twig'],
		visuel: visuelAlm,
		alt: '',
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
