import {
  collection,
  doc,
  getDoc,
  getDocs,
  addDoc,
  setDoc,
  updateDoc,
  deleteDoc,
  onSnapshot,
  query,
  orderBy,
  where,
  type DocumentData,
  type QueryConstraint,
} from "firebase/firestore";
import { db } from "../components/firebase";
import type {
  User,
  Society,
  Event,
  Collaboration,
  MarketplaceItem,
  Sponsorship,
  Notification,
  MarketingCampaign,
} from "../types";

// Generic helpers
const col = (name: string) => collection(db, name);
const docRef = (name: string, id: string) => doc(db, name, id);

async function getAllTyped<T>(
  collectionName: string,
  constraints: QueryConstraint[] = []
): Promise<T[]> {
  const q = constraints.length
    ? query(col(collectionName), ...constraints)
    : col(collectionName);
  const snap = await getDocs(q);
  return snap.docs.map((d) => (d.data() as T));
}

async function getByIdTyped<T>(collectionName: string, id: string): Promise<T | null> {
  const ref = docRef(collectionName, id);
  const snap = await getDoc(ref);
  if (!snap.exists()) return null;
  return snap.data() as T;
}

async function createTyped<T extends { id?: string }>(
  collectionName: string,
  data: Omit<T, "id">
): Promise<string> {
  const snap = await addDoc(col(collectionName), data as DocumentData);
  return snap.id;
}

async function updateTyped<T>(
  collectionName: string,
  id: string,
  data: Partial<T>
): Promise<void> {
  await updateDoc(docRef(collectionName, id), data as DocumentData);
}

async function deleteTyped(collectionName: string, id: string): Promise<void> {
  await deleteDoc(docRef(collectionName, id));
}

// Users
const USERS = "users";

export const getAllUsers = () => getAllTyped<User>("users");
export const getUserById = (id: string) => getByIdTyped<User>("users", id);
export const createUser = (data: Omit<User, "uid"> & { uid: string }) =>
  setDoc(docRef(USERS, data.uid), data).then(() => data.uid);
export const updateUser = (id: string, data: Partial<User>) =>
  updateTyped<User>(USERS, id, data);
export const deleteUser = (id: string) => deleteTyped(USERS, id);

// Societies
const SOCIETIES = "societies";

export const getAllSocieties = () =>
  getAllTyped<Society>(SOCIETIES, [orderBy("activityScore", "desc")]);
export const getSocietyById = (id: string) =>
  getByIdTyped<Society>(SOCIETIES, id);
export const createSociety = (data: Omit<Society, "id">) =>
  createTyped<Society>(SOCIETIES, data);
export const updateSociety = (id: string, data: Partial<Society>) =>
  updateTyped<Society>(SOCIETIES, id, data);
export const deleteSociety = (id: string) => deleteTyped(SOCIETIES, id);

export const onSocietiesSnapshot = (
  callback: (societies: Society[]) => void,
  onError?: (error: Error) => void
) => {
  const q = query(col(SOCIETIES), orderBy("activityScore", "desc"));
  return onSnapshot(
    q,
    (snap) => {
      const data = snap.docs.map(
        (d) => (d.data() as Society)
      );
      callback(data);
    },
    (err) => onError?.(err as Error)
  );
};

// Events
const EVENTS = "events";

export const getAllEvents = () =>
  getAllTyped<Event>(EVENTS, [orderBy("date", "asc")]);
export const getEventById = (id: string) => getByIdTyped<Event>(EVENTS, id);
export const createEvent = (data: Omit<Event, "id">) =>
  createTyped<Event>(EVENTS, data);
export const updateEvent = (id: string, data: Partial<Event>) =>
  updateTyped<Event>(EVENTS, id, data);
export const deleteEvent = (id: string) => deleteTyped(EVENTS, id);

// Collaborations
const COLLABS = "collaborations";

export const getAllCollaborations = () =>
  getAllTyped<Collaboration>(COLLABS, [orderBy("createdAt", "desc")]);
export const getCollaborationById = (id: string) =>
  getByIdTyped<Collaboration>(COLLABS, id);
export const createCollaboration = (data: Omit<Collaboration, "id">) =>
  createTyped<Collaboration>(COLLABS, data);
export const updateCollaboration = (id: string, data: Partial<Collaboration>) =>
  updateTyped<Collaboration>(COLLABS, id, data);
export const deleteCollaboration = (id: string) => deleteTyped(COLLABS, id);

export const onCollaborationsSnapshot = (
  callback: (collabs: Collaboration[]) => void,
  onError?: (error: Error) => void
) => {
  const q = query(col(COLLABS), orderBy("createdAt", "desc"));
  return onSnapshot(
    q,
    (snap) => {
      const data = snap.docs.map(
        (d) => (d.data() as Collaboration)
      );
      callback(data);
    },
    (err) => onError?.(err as Error)
  );
};

// Marketplace
const MARKETPLACE = "marketplace";

export const getAllMarketplaceItems = () =>
  getAllTyped<MarketplaceItem>(MARKETPLACE, [orderBy("createdAt", "desc")]);
export const getMarketplaceItemById = (id: string) =>
  getByIdTyped<MarketplaceItem>(MARKETPLACE, id);
export const createMarketplaceItem = (data: Omit<MarketplaceItem, "id">) =>
  createTyped<MarketplaceItem>(MARKETPLACE, data);
export const updateMarketplaceItem = (
  id: string,
  data: Partial<MarketplaceItem>
) => updateTyped<MarketplaceItem>(MARKETPLACE, id, data);
export const deleteMarketplaceItem = (id: string) =>
  deleteTyped(MARKETPLACE, id);

// Sponsorships
const SPONSORSHIPS = "sponsorships";

export const getAllSponsorships = () =>
  getAllTyped<Sponsorship>(SPONSORSHIPS, [orderBy("proposedAt", "desc")]);
export const getSponsorshipById = (id: string) =>
  getByIdTyped<Sponsorship>(SPONSORSHIPS, id);
export const createSponsorship = (data: Omit<Sponsorship, "id">) =>
  createTyped<Sponsorship>(SPONSORSHIPS, data);
export const updateSponsorship = (id: string, data: Partial<Sponsorship>) =>
  updateTyped<Sponsorship>(SPONSORSHIPS, id, data);
export const deleteSponsorship = (id: string) => deleteTyped(SPONSORSHIPS, id);

// Notifications
const NOTIFICATIONS = "notifications";

export const getAllNotifications = () =>
  getAllTyped<Notification>(NOTIFICATIONS, [orderBy("createdAt", "desc")]);
export const getNotificationById = (id: string) =>
  getByIdTyped<Notification>(NOTIFICATIONS, id);
export const createNotification = (data: Omit<Notification, "id">) =>
  createTyped<Notification>(NOTIFICATIONS, data);
export const updateNotification = (id: string, data: Partial<Notification>) =>
  updateTyped<Notification>(NOTIFICATIONS, id, data);
export const deleteNotification = (id: string) =>
  deleteTyped(NOTIFICATIONS, id);

export const onNotificationsSnapshot = (
  userId: string,
  callback: (notifications: Notification[]) => void,
  onError?: (error: Error) => void
) => {
  const q = query(
    col(NOTIFICATIONS),
    where("userId", "==", userId),
    orderBy("createdAt", "desc")
  );
  return onSnapshot(
    q,
    (snap) => {
      const data = snap.docs.map(
        (d) => (d.data() as Notification)
      );
      callback(data);
    },
    (err) => onError?.(err as Error)
  );
};

// Campaigns
const CAMPAIGNS = "campaigns";

export const getAllCampaigns = () =>
  getAllTyped<MarketingCampaign>(CAMPAIGNS, [orderBy("createdAt", "desc")]);
export const getCampaignById = (id: string) =>
  getByIdTyped<MarketingCampaign>(CAMPAIGNS, id);
export const createCampaign = (data: Omit<MarketingCampaign, "id">) =>
  createTyped<MarketingCampaign>(CAMPAIGNS, data);
export const updateCampaign = (id: string, data: Partial<MarketingCampaign>) =>
  updateTyped<MarketingCampaign>(CAMPAIGNS, id, data);
export const deleteCampaign = (id: string) => deleteTyped(CAMPAIGNS, id);

