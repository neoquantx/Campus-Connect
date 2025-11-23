import { auth, db } from "../firebase/config";
import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  query,
  updateDoc,
  where,
} from "firebase/firestore";
import { fetchUserProfile } from "./auth";

const EVENTS_COLLECTION = "events";
const REGISTRATIONS_COLLECTION = "registrations";

// Local cache for registrations (persist recent registrations)
let registrationCache = [];

const MOCK_EVENTS = [
  {
    _id: "mock-1",
    title: "AI & Innovation Summit",
    date: new Date().toISOString(),
    location: "Main Auditorium",
    coverImage: "https://picsum.photos/seed/ai/600/400",
    description:
      "Join industry experts to explore the latest trends in AI, robotics, and innovation across campuses.",
  },
  {
    _id: "mock-2",
    title: "Startup Pitch Night",
    date: new Date(Date.now() + 86400000).toISOString(),
    location: "Innovation Lab",
    coverImage: "https://picsum.photos/seed/startup/600/400",
    description:
      "Student founders get 5 minutes to pitch their ideas to VCs and alumni mentors. Snacks included!",
  },
];

const MOCK_REGISTRATIONS = [
  {
    _id: "reg-mock-1",
    event: MOCK_EVENTS[0],
    ticketId: "TICKET-12345",
    status: "registered",
  },
  {
    _id: "reg-mock-2",
    event: MOCK_EVENTS[1],
    ticketId: "TICKET-56789",
    status: "waitlisted",
  },
];

const mapEventDoc = (eventSnap) => ({
  _id: eventSnap.id,
  ...eventSnap.data(),
});

const mapRegistrationDoc = (regSnap) => ({
  _id: regSnap.id,
  ...regSnap.data(),
});

export const getAllEvents = async () => {
  try {
    const snapshot = await getDocs(collection(db, EVENTS_COLLECTION));
    return snapshot.docs.map(mapEventDoc);
  } catch (err) {
    console.warn("Falling back to mock events", err?.message);
    return MOCK_EVENTS;
  }
};

export const saveEventForUser = async (event) => {
  const currentUser = auth.currentUser;
  if (!currentUser) throw new Error("User must be logged in to save events");

  const payload = {
    userId: currentUser.uid,
    eventId: event._id || event.id || null,
    event,
    title: event.title || "",
    createdAt: new Date().toISOString(),
  };

  const docRef = await addDoc(collection(db, "savedEvents"), payload);
  return { _id: docRef.id, ...payload };
};

export const unsaveEventForUser = async (eventId) => {
  const currentUser = auth.currentUser;
  if (!currentUser) throw new Error("User must be logged in to unsave events");

  const q = query(collection(db, "savedEvents"), where("userId", "==", currentUser.uid), where("eventId", "==", eventId));
  const snap = await getDocs(q);
  const deleted = [];
  for (const d of snap.docs) {
    await deleteDoc(d.ref);
    deleted.push(d.id);
  }
  return deleted;
};

export const getSavedEventsForUser = async () => {
  const currentUser = auth.currentUser;
  if (!currentUser) return [];

  const q = query(collection(db, "savedEvents"), where("userId", "==", currentUser.uid));
  const snap = await getDocs(q);
  return snap.docs.map((d) => ({ _id: d.id, ...d.data() }));
};

export const registerForEvent = async (eventId) => {
  try {
    const currentUser = auth.currentUser;
    if (!currentUser) {
      throw new Error("User must be logged in to register for events");
    }

    const eventRef = doc(db, EVENTS_COLLECTION, eventId);
    const eventSnap = await getDoc(eventRef);

    if (!eventSnap.exists()) {
      throw new Error("Event not found");
    }

    const eventData = mapEventDoc(eventSnap);
    const profile = await fetchUserProfile(currentUser.uid);

    const ticketId = `TICKET-${Math.random().toString(36).slice(2, 8).toUpperCase()}`;

    const payload = {
      userId: currentUser.uid,
      eventId,
      ticketId,
      status: "registered",
      createdAt: new Date().toISOString(),
      event: eventData,
      user: {
        id: currentUser.uid,
        name:
          profile?.name ||
          currentUser.displayName ||
          currentUser.email?.split("@")[0] ||
          "",
        email: currentUser.email,
      },
    };

    const regRef = await addDoc(collection(db, REGISTRATIONS_COLLECTION), payload);

    const registration = {
      _id: regRef.id,
      ...payload,
    };

    // Add to cache
    registrationCache.push(registration);

    return registration;
  } catch (err) {
    console.warn("Using mock registration", err?.message);
    const event = MOCK_EVENTS.find((evt) => evt._id === eventId) || MOCK_EVENTS[0];
    const registration = {
      _id: `mock-${Date.now()}`,
      eventId: event?._id,
      ticketId: `DEMO-${Math.floor(Math.random() * 90000 + 10000)}`,
      status: "registered",
      event,
    };
    
    // Add to cache
    registrationCache.push(registration);
    
    return registration;
  }
};

export const getMyRegistrations = async () => {
  const currentUser = auth.currentUser;
  
  try {
    if (!currentUser) {
      console.warn("No user logged in, returning cached + mock registrations");
      return [...registrationCache, ...MOCK_REGISTRATIONS];
    }

    const registrationsQuery = query(
      collection(db, REGISTRATIONS_COLLECTION),
      where("userId", "==", currentUser.uid)
    );

    const snapshot = await getDocs(registrationsQuery);
    const registrations = snapshot.docs.map(mapRegistrationDoc);
    
    // Merge Firestore registrations with cached ones, removing duplicates by ticketId
    const ticketIds = new Set(registrations.map((r) => r.ticketId));
    const cachedRegistrations = registrationCache.filter(
      (r) => !ticketIds.has(r.ticketId)
    );
    
    const allRegistrations = [...registrations, ...cachedRegistrations];
    
    // If no registrations found from both sources, return mock data as fallback
    if (allRegistrations.length === 0) {
      console.warn("No registrations found, returning mock data");
      return MOCK_REGISTRATIONS;
    }
    
    return allRegistrations;
  } catch (err) {
    console.warn("Error fetching registrations, using cache + mock", err?.message);
    return [...registrationCache, ...MOCK_REGISTRATIONS];
  }
};

export const createEvent = async (eventData) => {
  const payload = {
    ...eventData,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };

  const docRef = await addDoc(collection(db, EVENTS_COLLECTION), payload);

  return {
    _id: docRef.id,
    ...payload,
  };
};

export const updateEvent = async (eventId, data) => {
  const eventRef = doc(db, EVENTS_COLLECTION, eventId);
  await updateDoc(eventRef, {
    ...data,
    updatedAt: new Date().toISOString(),
  });

  const updated = await getDoc(eventRef);

  return mapEventDoc(updated);
};

export const getAllAdminEvents = async () => {
  return getAllEvents();
};

export const deleteEvent = async (eventId) => {
  await deleteDoc(doc(db, EVENTS_COLLECTION, eventId));
  return { success: true };
};

export const getParticipants = async (eventId) => {
  const registrationsQuery = query(
    collection(db, REGISTRATIONS_COLLECTION),
    where("eventId", "==", eventId)
  );

  const snapshot = await getDocs(registrationsQuery);
  return snapshot.docs.map(mapRegistrationDoc);
};

export const checkinParticipant = async (regId) => {
  const registrationRef = doc(db, REGISTRATIONS_COLLECTION, regId);
  await updateDoc(registrationRef, {
    status: "checked-in",
    checkedInAt: new Date().toISOString(),
  });

  const updated = await getDoc(registrationRef);
  return mapRegistrationDoc(updated);
};

export const checkinByTicketId = async (ticketId) => {
  const registrationsQuery = query(
    collection(db, REGISTRATIONS_COLLECTION),
    where("ticketId", "==", ticketId)
  );

  const snapshot = await getDocs(registrationsQuery);

  if (snapshot.empty) {
    throw new Error("Ticket not found");
  }

  const registrationDoc = snapshot.docs[0];

  await updateDoc(registrationDoc.ref, {
    status: "checked-in",
    checkedInAt: new Date().toISOString(),
  });

  return {
    _id: registrationDoc.id,
    ...registrationDoc.data(),
    status: "checked-in",
    checkedInAt: new Date().toISOString(),
  };
};

