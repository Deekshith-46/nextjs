"use client";
import Image from "next/image";
import users from "./images";
import Link from "next/link";

const PhotoFeedPage = () => {
  return (
    <div className="p-4">
      <h1 className="text-2xl font-bold mb-4">Photo Feed Page</h1>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
        {users.map((user) => (
          <div key={user.id} className="w-full">
            <Link href={`/photo-feed/${user.id}`}>
              <Image
                alt={user.name}
                src={user.src}
                width={300}
                height={300}
                className="w-full h-auto object-cover aspect-square rounded-md shadow-sm hover:scale-105 transition"
              />
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
};

export default PhotoFeedPage;
