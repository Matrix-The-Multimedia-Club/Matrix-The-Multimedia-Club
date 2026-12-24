import { useState, useEffect } from "react";
import EventCard from "./EventCard";
import { db, ref, onValue, isFirebaseDemoConfig } from "../firebase";

const defaultArchiveEvents = [
  {
    id: "evt_1",
    image: "/event-media-morphosis.png",
    title: "Media Morphosis 2025",
    date: "July 27, 2025",
    category: "archive",
    attendees: "200 attendees",
    description:
      "Matrix Club in partnership with Unstop hosted Media Morphosis at VIT Bhopal. The event explored how Data Science and Social Media Analytics shape branding and business strategies. Participants enjoyed an insightful learning session followed by a hackathon-style quiz and case study, applying data-driven insights to real-world challenges.",
  },
  {
    id: "evt_2",
    image: "/event-airm.png",
    title: "AIRM 2025",
    date: "December 30, 2025",
    category: "archive",
    attendees: "150 attendees",
    description:
      "Matrix Club, the Multimedia Club at VIT Bhopal, hosted AIRM 2025—an online event for college students focused on Artificial Intelligence, Robotics, and Multimedia. With over 100 participants, the session delivered valuable insights through expert talks, interactive discussions, and engaging quizzes, inspiring young minds to explore emerging technologies and real-world applications.",
  },
  {
    id: "evt_3",
    image: "/event-matrixmatch.png",
    title: "MatrixMatch 2026",
    date: "February 20, 2026",
    category: "archive",
    attendees: "150 attendees",
    description:
      "Matrix Club hosted MatchMatrix – Tech Compatibility & Collaboration Test, an interactive technical event that combined technology, logical thinking, and collaborative assessment in a safe campus environment. The event featured a custom-built in-house web platform developed by students, where participants completed a technical and personality-oriented quiz and were grouped using a compatibility algorithm.",
  },
];

const emptyCopy = {
  upcoming: {
    title: "The next event is in the works",
    text: "Nothing is scheduled yet. Until then, see what we've hosted so far.",
  },
  ongoing: {
    title: "No contests are running right now",
    text: "New contests will show up here. Until then, see our past events.",
  },
  archive: {
    title: "No past events yet",
    text: "Finished events will appear here.",
  },
};

const getCategory = (event) => (event.category || "archive").toLowerCase();

const EventGrid = ({ events }) => (
  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
    {events.map((event, idx) => (
      <EventCard
        key={event.id || idx}
        image={event.image}
        title={event.title}
        date={event.date}
        attendees={event.attendees}
        description={event.description}
      />
    ))}
  </div>
);

const EventArchive = ({ category = "archive", onViewArchive }) => {
  const [events, setEvents] = useState(defaultArchiveEvents);

  useEffect(() => {
    if (isFirebaseDemoConfig()) {
      const saved = localStorage.getItem("mock_events_list");
      if (saved) {
        setEvents(JSON.parse(saved));
      } else {
        setEvents(defaultArchiveEvents);
      }
      return;
    }

    try {
      const eventsRef = ref(db, "events");
      const unsubscribe = onValue(eventsRef, (snapshot) => {
        if (snapshot.exists()) {
          const val = snapshot.val();
          const list = Object.keys(val).map((k) => ({ ...val[k], id: val[k].id || k }));
          setEvents(list);
        } else {
          setEvents(defaultArchiveEvents);
        }
      });

      return () => unsubscribe();
    } catch (err) {
      console.warn("Error fetching events from Firebase:", err);
      setEvents(defaultArchiveEvents);
    }
  }, []);

  const current = category.toLowerCase();
  const categoryEvents = events.filter((e) => getCategory(e) === current);

  if (categoryEvents.length > 0) {
    return <EventGrid events={categoryEvents} />;
  }

  // Newest first, shown when the selected tab is empty
  const pastEvents =
    current === "archive"
      ? []
      : events
          .filter((e) => getCategory(e) === "archive")
          .sort((a, b) => (Date.parse(b.date) || 0) - (Date.parse(a.date) || 0))
          .slice(0, 3);

  const copy = emptyCopy[current] || emptyCopy.archive;

  return (
    <div className="flex flex-col gap-10">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-5 p-6 sm:p-8 rounded-2xl border border-purple-500/20 bg-[#12131a]">
        <div className="flex flex-col gap-1.5">
          <h2 className="text-lg sm:text-xl font-bold text-white">{copy.title}</h2>
          <p className="text-sm text-gray-400">{copy.text}</p>
        </div>
        {pastEvents.length > 0 && onViewArchive && (
          <button
            onClick={onViewArchive}
            className="shrink-0 self-start sm:self-auto px-5 py-2.5 rounded-xl bg-purple-600 hover:bg-purple-500 text-sm font-bold text-white cursor-pointer transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-purple-400"
          >
            View all past events
          </button>
        )}
      </div>

      {pastEvents.length > 0 && (
        <div className="flex flex-col gap-5">
          <h2 className="text-2xl font-black tracking-tight text-white">Recent events</h2>
          <EventGrid events={pastEvents} />
        </div>
      )}
    </div>
  );
};

export default EventArchive;