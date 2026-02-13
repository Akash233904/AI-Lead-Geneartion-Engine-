import {
    collection,
    doc,
    getDocs,
    getDoc,
    addDoc,
    updateDoc,
    deleteDoc,
    query,
    where,
    orderBy,
    limit,
    onSnapshot,
    Timestamp,
    QueryConstraint,
} from 'firebase/firestore';
import { db } from '@/lib/firebase';
import { Lead, LeadStatus } from '@/types/lead';

const LEADS_COLLECTION = 'leads';

// Convert Firebase Timestamp to ISO string
const timestampToString = (timestamp: any): string => {
    if (timestamp?.toDate) {
        return timestamp.toDate().toISOString();
    }
    return timestamp || new Date().toISOString();
};

// Convert Lead data from Firestore format
const convertFirestoreLead = (doc: any): Lead => {
    const data = doc.data();
    return {
        ...data,
        id: doc.id,
        createdAt: timestampToString(data.createdAt),
        updatedAt: timestampToString(data.updatedAt),
        scoredAt: data.scoredAt ? timestampToString(data.scoredAt) : undefined,
        engagement: {
            ...data.engagement,
            lastActive: timestampToString(data.engagement?.lastActive),
        },
        interactions: data.interactions?.map((interaction: any) => ({
            ...interaction,
            timestamp: timestampToString(interaction.timestamp),
        })) || [],
    } as Lead;
};

// Get all leads
export const getAllLeads = async (): Promise<Lead[]> => {
    try {
        const querySnapshot = await getDocs(collection(db, LEADS_COLLECTION));
        return querySnapshot.docs.map(convertFirestoreLead);
    } catch (error) {
        console.error('Error fetching leads:', error);
        throw error;
    }
};

// Get a single lead by ID
export const getLeadById = async (id: string): Promise<Lead | null> => {
    try {
        const docRef = doc(db, LEADS_COLLECTION, id);
        const docSnap = await getDoc(docRef);

        if (docSnap.exists()) {
            return convertFirestoreLead(docSnap);
        }
        return null;
    } catch (error) {
        console.error('Error fetching lead:', error);
        throw error;
    }
};

// Create a new lead
export const createLead = async (leadData: Omit<Lead, 'id'>): Promise<string> => {
    try {
        const docRef = await addDoc(collection(db, LEADS_COLLECTION), {
            ...leadData,
            createdAt: Timestamp.now(),
            updatedAt: Timestamp.now(),
            engagement: {
                ...leadData.engagement,
                lastActive: Timestamp.fromDate(new Date(leadData.engagement.lastActive)),
            },
            interactions: leadData.interactions.map(interaction => ({
                ...interaction,
                timestamp: Timestamp.fromDate(new Date(interaction.timestamp)),
            })),
        });
        return docRef.id;
    } catch (error) {
        console.error('Error creating lead:', error);
        throw error;
    }
};

// Update a lead
export const updateLead = async (id: string, updates: Partial<Lead>): Promise<void> => {
    try {
        const docRef = doc(db, LEADS_COLLECTION, id);
        await updateDoc(docRef, {
            ...updates,
            updatedAt: Timestamp.now(),
        });
    } catch (error) {
        console.error('Error updating lead:', error);
        throw error;
    }
};

// Delete a lead
export const deleteLead = async (id: string): Promise<void> => {
    try {
        const docRef = doc(db, LEADS_COLLECTION, id);
        await deleteDoc(docRef);
    } catch (error) {
        console.error('Error deleting lead:', error);
        throw error;
    }
};

// Query leads with filters
export const queryLeads = async (
    filters: {
        status?: LeadStatus;
        minScore?: number;
        maxScore?: number;
        source?: string;
        limit?: number;
    } = {}
): Promise<Lead[]> => {
    try {
        const constraints: QueryConstraint[] = [];

        if (filters.status) {
            constraints.push(where('status', '==', filters.status));
        }
        if (filters.minScore !== undefined) {
            constraints.push(where('score', '>=', filters.minScore));
        }
        if (filters.maxScore !== undefined) {
            constraints.push(where('score', '<=', filters.maxScore));
        }
        if (filters.source) {
            constraints.push(where('source', '==', filters.source));
        }

        constraints.push(orderBy('createdAt', 'desc'));

        if (filters.limit) {
            constraints.push(limit(filters.limit));
        }

        const q = query(collection(db, LEADS_COLLECTION), ...constraints);
        const querySnapshot = await getDocs(q);
        return querySnapshot.docs.map(convertFirestoreLead);
    } catch (error) {
        console.error('Error querying leads:', error);
        throw error;
    }
};

// Subscribe to real-time updates for all leads
export const subscribeToLeads = (
    callback: (leads: Lead[]) => void,
    errorCallback?: (error: Error) => void
) => {
    try {
        const q = query(collection(db, LEADS_COLLECTION), orderBy('createdAt', 'desc'));

        return onSnapshot(
            q,
            (querySnapshot) => {
                const leads = querySnapshot.docs.map(convertFirestoreLead);
                callback(leads);
            },
            (error) => {
                console.error('Error in leads subscription:', error);
                if (errorCallback) {
                    errorCallback(error as Error);
                }
            }
        );
    } catch (error) {
        console.error('Error setting up leads subscription:', error);
        throw error;
    }
};

// Subscribe to a single lead
export const subscribeToLead = (
    id: string,
    callback: (lead: Lead | null) => void,
    errorCallback?: (error: Error) => void
) => {
    try {
        const docRef = doc(db, LEADS_COLLECTION, id);

        return onSnapshot(
            docRef,
            (docSnap) => {
                if (docSnap.exists()) {
                    callback(convertFirestoreLead(docSnap));
                } else {
                    callback(null);
                }
            },
            (error) => {
                console.error('Error in lead subscription:', error);
                if (errorCallback) {
                    errorCallback(error as Error);
                }
            }
        );
    } catch (error) {
        console.error('Error setting up lead subscription:', error);
        throw error;
    }
};

// Batch import leads
export const batchImportLeads = async (leads: Omit<Lead, 'id'>[]): Promise<void> => {
    try {
        const promises = leads.map(lead => createLead(lead));
        await Promise.all(promises);
    } catch (error) {
        console.error('Error batch importing leads:', error);
        throw error;
    }
};
