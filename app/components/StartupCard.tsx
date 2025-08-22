import { formatDate } from "@/lib/utils";
import { EyeIcon } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import React from "react";
import { Author, Startup } from "@/sanity.types";

export type startupCardType = Omit<Startup, "author"> & {author?: Author};

function StartupCard({ post }: { post: startupCardType }) {
  return (
    <li className="bg-white border-[5px] border-black py-6 px-5 rounded-[22px] shadow-200 hover:border-primary transition-all duration-500 hover:shadow-300 hover:bg-primary-100 group">
      <div className="flex justify-between items-center">
        <p className="font-medium text-[16px] bg-primary-100 px-4 py-2 rounded-full group-hover:bg-white-100">
          {formatDate(post._createdAt)}
        </p>
        <div className="flex gap-1.5">
          <EyeIcon className="size-6 text-primary" />
          <span className="text-16-medium">{post.views}</span>
        </div>
      </div>

      <div className="flex flex-col justify-between mt-5 gap-5">
        <div className="flex justify-between items-center mt-5 gap-5">
          <div className="">
            <Link href={`/user/${post.author?._id}`}>
              <p className="text-16-medium line-clamp-1 capitalize">{post.author?.name}</p>
            </Link>
            <Link href={`/startup/${post._id}`}>
              <h3 className="font-semibold text-xl line-clamp-1">
                {post.title}
              </h3>
            </Link>
          </div>
          <Link href={`/user/${post.author?._id}`}>
            <Image
              src={'https://avatars.dicebear.com/api/male/username.svg'}
              alt={post.author?.name!}
              width={48}
              height={48}
              className="rounded-full"
            />
          </Link>
        </div>

        <Link href={`/startup/${post?._id}`}>
          <p className="font-normal text-[16px] line-clamp-2 my-3 text-black-100 break-all">
            {post.description}
          </p>

          <img
            src={post.image}
            alt="placeholder"
            className="w-full h-[164px] rounded-[10px] object-cover"
          />
        </Link>

        <div className="flex items-center justify-between gap-3 mt-5">
          <Link href={`/?query=${post.category?.toLowerCase()}`}>
            <p className="text-xl font-medium">{post.category}</p>
          </Link>
          <Button
            className="rounded-full bg-black-200 font-medium text-[16px] text-white px-5 py-3"
            asChild
          >
            <Link href={`/startup/${post._id}`}>Details</Link>
          </Button>
        </div>
      </div>
    </li>
  );
}

export default StartupCard;
