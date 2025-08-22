import SearchBar from "../components/SearchBar";
import StartupCard, { startupCardType } from "../components/StartupCard";
import { STARTUP_QUERY } from "@/sanity/lib/quries";
import { sanityFetch, SanityLive } from "@/sanity/lib/live";
import { auth } from "@/auth";

export default async function Home({
  searchParams,
}: {
  searchParams: Promise<{ query?: string }>;
}) {
  const query = (await searchParams).query;
  const params = {search: query || null};
  const {data: posts} = await sanityFetch({query: STARTUP_QUERY, params });
  const session = await auth();
  console.log(session?._id);
  return (
    <>
      <section className="font-work-sans bg-primary px-10 py-20 flex items-center justify-center flex-col gap-5">
        <h1 className="heading mx-auto">
          Pitch Your Startup, Connect with Entrepreneurs
        </h1>
        <p className="text-white text-2xl">
          Submit Ideas, Vote on Pitches, and Get Noticed in Virtual Competitions
        </p>
        <SearchBar query={query} />
      </section>

      <section className="flex flex-col gap-5 p-10">
        <p className="text-2xl font-semibold">{query? "Searching for startups like " + query : "All startups"}</p>
        <ul className="mt-7 grid md:grid-cols-3 sm:grid-cols-2 gap-5">
          {
            posts?.length > 0 ? (
              posts.map((post: any, i: number)=>{
                return (
                  <StartupCard key={i} post={post}/>
                )
              })
            ):(
              <p>No startups found</p>
            )
          }
        </ul>
      </section>
      <SanityLive/>
    </>
  );
}
