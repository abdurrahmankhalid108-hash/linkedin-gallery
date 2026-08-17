import Image from "next/image";
import type { StaticImageData } from "next/image";
import img1 from "./images/img1.jpg";
import img2 from "./images/img2.jpg";
import img3 from "./images/img3.jpg";
import img4 from "./images/img4.jpg";
import img5 from "./images/img5.jpg";
import img6 from "./images/img6.jpg";
import img7 from "./images/img7.jpg";
import img8 from "./images/img8.jpg";
import img9 from "./images/img9.jpg";
import img10 from "./images/img10.jpg";
import img11 from "./images/img11.jpg";
import img12 from "./images/img12.jpg";

type Post = {
  id: number;
  name: string;
  title: string;
  time: string;
  image: StaticImageData;
  imageAlt: string;
  caption: string;
  likes: string;
  comments: string;
};

const posts: Post[] = [
  {
    id: 1,
    name: "Aarav Sharma",
    title: "Senior Software Engineer @ TechNova",
    time: "2h",
    image: img1,
    imageAlt: "Team collaboration during a design sprint",
    caption:
      "Spent the morning pairing on our new design system. Nothing beats whiteboarding with a great team. 🎨",
    likes: "1.2K",
    comments: "84",
  },
  {
    id: 2,
    name: "Priya Patel",
    title: "Product Designer @ Fintrack",
    time: "4h",
    image: img2,
    imageAlt: "Mountain landscape at sunrise",
    caption: "Weekend reset. Sometimes the best product ideas come from stepping away. 🌄",
    likes: "3.4K",
    comments: "210",
  },
  {
    id: 3,
    name: "Rohan Mehta",
    title: "Data Scientist @ InsightLab",
    time: "6h",
    image: img3,
    imageAlt: "Modern office desk setup",
    caption: "Just wrapped up our quarterly analytics review. The dashboards are looking sharp. 📊",
    likes: "876",
    comments: "45",
  },
  {
    id: 4,
    name: "Sana Khan",
    title: "Frontend Engineer @ PixelWorks",
    time: "8h",
    image: img4,
    imageAlt: "Coastal city skyline at dusk",
    caption: "Pro tip: refactor one file a day. Small wins compound into a cleaner codebase. ✨",
    likes: "2.1K",
    comments: "132",
  },
  {
    id: 5,
    name: "Vikram Singh",
    title: "CTO @ CloudPeak",
    time: "12h",
    image: img5,
    imageAlt: "Hikers on a scenic trail",
    caption: "Hired 5 engineers this quarter. Here's what I learned about building a world-class team.",
    likes: "5.6K",
    comments: "348",
  },
  {
    id: 6,
    name: "Ananya Iyer",
    title: "Marketing Lead @ BrandUp",
    time: "1d",
    image: img6,
    imageAlt: "Team working together in a meeting room",
    caption: "Launch day! 🚀 Proud of what the team shipped. Link in the comments.",
    likes: "987",
    comments: "67",
  },
  {
    id: 7,
    name: "Karan Kapoor",
    title: "DevOps Engineer @ CloudNative",
    time: "1d",
    image: img7,
    imageAlt: "Architecture of a modern building",
    caption: "Our new CI/CD pipeline cut deployment time from 25 minutes to 90 seconds. Thread below. 🧵",
    likes: "4.2K",
    comments: "256",
  },
  {
    id: 8,
    name: "Meera Nair",
    title: "UX Researcher @ DesignHub",
    time: "1d",
    image: img8,
    imageAlt: "City street scene with people walking",
    caption: "Spent the week interviewing users. The biggest takeaway: clarity beats cleverness.",
    likes: "1.5K",
    comments: "98",
  },
  {
    id: 9,
    name: "Aditya Joshi",
    title: "Full Stack Developer @ Stackify",
    time: "2d",
    image: img9,
    imageAlt: "Open notebook and coffee on a desk",
    caption: "Sharing my notes on building real-time features with WebSockets. Save this for later. 📌",
    likes: "2.8K",
    comments: "174",
  },
  {
    id: 10,
    name: "Neha Gupta",
    title: "Founder @ LoopStart",
    time: "2d",
    image: img10,
    imageAlt: "Minimalist workspace with plants",
    caption: "Two years since I started my company. It wasn't a straight line, but I wouldn't trade it.",
    likes: "6.1K",
    comments: "402",
  },
  {
    id: 11,
    name: "Arjun Reddy",
    title: "AI Engineer @ NeuralCore",
    time: "3d",
    image: img11,
    imageAlt: "Abstract light trail photography",
    caption: "Experimenting with diffusion models for a side project. The results are... interesting. 🤖",
    likes: "1.9K",
    comments: "121",
  },
  {
    id: 12,
    name: "Ishita Verma",
    title: "Engineering Manager @ ScaleUp",
    time: "3d",
    image: img12,
    imageAlt: "Calm lake view at golden hour",
    caption: "Promoted 3 people this quarter. Invest in your team and they'll invest in you.",
    likes: "3.1K",
    comments: "198",
  },
];

function Navbar() {
  return (
    <header className="sticky top-0 z-10 border-b border-gray-200 bg-white">
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between px-4">
        <div className="flex items-center gap-2">
          <span className="text-3xl font-bold text-blue-600">in</span>
          <span className="hidden font-semibold text-gray-800 sm:block">Gallery</span>
        </div>
        <div className="flex items-center gap-4 text-sm font-medium text-gray-600">
          <span className="cursor-pointer hover:text-gray-900">Home</span>
          <span className="cursor-pointer hover:text-gray-900">My Network</span>
          <span className="cursor-pointer hover:text-gray-900">Jobs</span>
          <span className="hidden cursor-pointer hover:text-gray-900 sm:block">Messaging</span>
          <span className="hidden cursor-pointer hover:text-gray-900 md:block">Notifications</span>
        </div>
        <div className="flex h-9 w-9 items-center justify-center rounded-full bg-blue-100 text-sm font-semibold text-blue-700">
          JS
        </div>
      </div>
    </header>
  );
}

function PostCard({ post }: { post: Post }) {
  return (
    <article className="mb-4 break-inside-avoid overflow-hidden rounded-lg border border-gray-200 bg-white shadow-sm">
      <div className="flex items-center gap-3 p-4">
        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-blue-100 text-sm font-semibold text-blue-700">
          {post.name
            .split(" ")
            .map((word) => word[0])
            .join("")
            .slice(0, 2)}
        </div>
        <div className="min-w-0">
          <p className="truncate font-semibold text-gray-900">{post.name}</p>
          <p className="truncate text-xs text-gray-500">{post.title}</p>
          <p className="text-xs text-gray-400">{post.time} · 🌐</p>
        </div>
        <span className="ml-auto cursor-pointer text-xl text-gray-400 hover:text-gray-600">⋯</span>
      </div>

      <p className="px-4 pb-3 text-sm text-gray-800">{post.caption}</p>

      <Image
        src={post.image}
        alt={post.imageAlt}
        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
        className="h-auto w-full"
      />

      <div className="flex items-center justify-between px-4 py-2 text-xs text-gray-500">
        <span className="flex items-center gap-1">
          <span className="flex h-4 w-4 items-center justify-center rounded-full bg-blue-600 text-[8px] text-white">
            👍
          </span>
          {post.likes}
        </span>
        <span>
          {post.comments} comments
        </span>
      </div>

      <div className="grid grid-cols-3 border-t border-gray-100 text-sm font-medium text-gray-600">
        <button className="flex items-center justify-center gap-2 py-2.5 transition-colors hover:bg-gray-50">
          👍 Like
        </button>
        <button className="flex items-center justify-center gap-2 py-2.5 transition-colors hover:bg-gray-50">
          💬 Comment
        </button>
        <button className="flex items-center justify-center gap-2 py-2.5 transition-colors hover:bg-gray-50">
          ↪ Share
        </button>
      </div>
    </article>
  );
}

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col bg-zinc-50">
      <Navbar />
      <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-6">
        <div className="mb-6 rounded-lg border border-gray-200 bg-white p-4">
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-blue-100 text-base font-semibold text-blue-700">
              JS
            </div>
            <button className="flex-1 rounded-full border border-gray-300 bg-white px-4 py-2.5 text-left text-sm text-gray-500 transition-colors hover:bg-gray-50">
              Start a post, try writing with AI
            </button>
          </div>
          <div className="mt-4 flex items-center justify-between border-t border-gray-100 pt-3 text-sm text-gray-600">
            <span className="flex cursor-pointer items-center gap-2 rounded p-2 hover:bg-gray-50">📷 Photo</span>
            <span className="flex cursor-pointer items-center gap-2 rounded p-2 hover:bg-gray-50">🎥 Video</span>
            <span className="flex cursor-pointer items-center gap-2 rounded p-2 hover:bg-gray-50">📝 Write article</span>
          </div>
        </div>

        <div className="columns-1 gap-4 sm:columns-2 lg:columns-3">
          {posts.map((post) => (
            <PostCard key={post.id} post={post} />
          ))}
        </div>
      </main>
    </div>
  );
}
