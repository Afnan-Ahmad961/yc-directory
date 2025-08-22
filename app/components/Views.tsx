import { client } from "@/sanity/lib/client";
import { STARTUP_VIEWS_QUERY } from "@/sanity/lib/quries"; 
import { writeClient } from "@/sanity/lib/write";

const View = async ({ id }: { id: string }) => {

  const {views: totalviews} = await client.withConfig({useCdn: false}).fetch(STARTUP_VIEWS_QUERY, {id});
  await writeClient.patch(id).set({views: totalviews + 1}).commit();

  return (
    <div className="flex justify-end items-center mt-5 fixed bottom-3 right-3">
      <p className="font-medium text-[16px] bg-primary-100 px-4 py-2 rounded-lg capitalize">
        <span className="font-black">Views: {totalviews}</span>
      </p>
    </div>
  );
};
export default View;