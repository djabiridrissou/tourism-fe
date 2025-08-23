
export interface Accommodation {
    id: string;
    name: string;
    type: 'hotel' | 'auberge' | 'camping' | 'gite';
    location: string;
    region: string;
    rating: number;
    rooms: number;
    pricePerNight: number;
    amenities: string[];
    status: 'actif' | 'inactif' | 'maintenance';
    contact: {
        phone: string;
        email: string;
    };
    image: string;
}

export interface Client {
    id: string;
    firstName: string;
    lastName: string;
    email: string;
    phone: string;
    nationality: string;
    totalBookings: number;
    totalSpent: number;
    lastBooking: string;
    status: 'actif' | 'inactif' | 'vip';
    joinDate: string;
}

export interface Reservation {
    id: string;
    client: string;
    destination: string;
    accommodation: string;
    checkIn: string;
    checkOut: string;
    guests: number;
    totalAmount: number;
    paidAmount: number;
    status: 'confirmée' | 'en_attente' | 'annulée' | 'terminée';
    paymentStatus: 'payé' | 'partiel' | 'impayé';
    createdAt: string;
}

export interface Transport {
    id: string;
    type: 'voiture' | 'bus' | 'avion' | 'bateau';
    provider: string;
    route: string;
    capacity: number;
    pricePerPerson: number;
    duration: string;
    amenities: string[];
    status: 'disponible' | 'complet' | 'maintenance';
    nextDeparture: string;
}

export interface FinanceItem {
    id: string;
    type: 'recette' | 'dépense';
    category: string;
    description: string;
    amount: number;
    tva: number;
    totalTTC: number;
    date: string;
    paymentMethod: string;
    invoiceNumber?: string;
    status: 'payé' | 'en_attente' | 'annulé';
}




const reservations: Reservation[] = [
    {
        id: 'R001',
        client: 'Koffi Mensah',
        destination: 'Cascade de Kpalimé',
        accommodation: 'Auberge Cascade',
        checkIn: '2024-08-25',
        checkOut: '2024-08-27',
        guests: 2,
        totalAmount: 125000,
        paidAmount: 125000,
        status: 'confirmée',
        paymentStatus: 'payé',
        createdAt: '2024-08-20'
    },
    {
        id: 'R002',
        client: 'Sarah Ablavi',
        destination: 'Lac Togo',
        accommodation: 'Hôtel 2 Février',
        checkIn: '2024-09-01',
        checkOut: '2024-09-03',
        guests: 1,
        totalAmount: 95000,
        paidAmount: 45000,
        status: 'en_attente',
        paymentStatus: 'partiel',
        createdAt: '2024-08-18'
    }
];


export interface Destination {
    _id: string;
    country: string;
    rating?: any;
    region: string;
    
    description: string;
    shortDescription: string;
    imageUrl: string;
    coordinates: any;
    topAttractions: string[];
    tags: string[];
    createdAt: string;
    updatedAt: string;
}

export interface PaginationProps {
    currentPage: number;
    totalPages: number;
    onPageChange: (page: number) => void;
}

export interface ImageModalProps {
    imageUrl: string;
    altText: string;
    onClose: () => void;
    onNext?: () => void;
    onPrev?: () => void;
    showNavigation?: boolean;
}

export interface Destination {
    _id: string;
    country: string;
    region: string;
    description: string;
    shortDescription: string; // Changed to required
    imageUrl: string;
    coordinates: any;
    topAttractions: string[];
    tags: string[];
    createdAt: string;
    updatedAt: string;
}

// Removed the duplicate Destination interface

// Removed the duplicate Destination interface

export interface PaginationInfo {
    currentPage: number;
    totalPages: number;
}