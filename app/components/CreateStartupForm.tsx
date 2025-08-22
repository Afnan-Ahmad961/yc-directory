"use client";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Textarea } from '@/components/ui/textarea';
import MDEditor from "@uiw/react-md-editor";
import { Send } from "lucide-react";
import React from "react";
import { startupFormSchema } from "@/lib/validation";
import z from "zod";
import { toast } from "sonner"
import { useRouter } from "next/navigation";
import { createPitch } from "@/lib/actions";

function CreateStartupForm() {
  const [errors, setErrors] = React.useState<Record<string, string>>({});
  const [pitch, setPitch] = React.useState<string>("");
  const [state, formAction, isPending] = React.useActionState(handleSumit, {error: "", status: "INITIAL"});
  const router = useRouter();

  async function handleSumit(prevState: any, formData: FormData){
    try{
      const formValues = {
        title: formData.get("title") as string,
        description: formData.get("description") as string,
        category: formData.get("category") as string,
        link: formData.get("link") as string,
        pitch,
      }
      await startupFormSchema.parseAsync(formValues);

      const result = await createPitch(state, formData, pitch);

      if(result.status === "SUCCESS"){
        toast("Success", {
          description: "Your startup pitch has been submitted successfully",
        })
        setTimeout(() => router.push("/startups/"+result._id), 3000) 
      }
      console.log(result);

      return result;

    }catch (error){
      if(error instanceof z.ZodError){
        const fieldErrors = error.flatten().fieldErrors;
        setErrors(fieldErrors as unknown as Record<string, string>);
        toast("Error", {
          description: "Please check your inputs and try again", 
        })
        return {...prevState, error: "Validation Failed", status: "ERROR"};
      };
      toast("Error", {
          description: "Something went wrong",
        })


      return {
        ...prevState,
        error: "Something went wrong",
        status: "ERROR",
      }
    }
  }
  return (
    <form
      action={formAction}
      className="max-w-2xl mx-auto bg-white my-10 space-y-8 px-6"
    >
      <div>
        <label
          htmlFor="title"
          className=" font-bold text-[18px] text-black uppercase"
        >
          Title
        </label>
        <Input
          id="title"
          name="title"
          placeholder="Title"
          required
          className="border-[3px] border-black px-5 py-7 text-[18px] text-black font-semibold rounded-full mt-3 placeholder:text-black-300"
        />
        {errors.title && (
          <p className="text-red-500 mt-2 ml-5">{errors.title}</p>
        )}
      </div>
      <div>
        <label
          htmlFor="description"
          className=" font-bold text-[18px] text-black uppercase"
        >
          Description
        </label>
        <Textarea
          id="description"
          name="description"
          placeholder="Description"
          required
          className="border-[3px] border-black p-5 text-[18px] text-black font-semibold rounded-[20px] mt-3 placeholder:text-black-300"
        />
        {errors.description && (
          <p className="text-red-500 mt-2 ml-5">{errors.description}</p>
        )}
      </div>
      <div>
        <label
          htmlFor="category"
          className="font-bold text-[18px] text-black uppercase"
        >
          Category
        </label>
        <Input
          id="category"
          name="category"
          className="border-[3px] border-black px-5 py-7 text-[18px] text-black font-semibold rounded-full mt-3 placeholder:text-black-300"
          required
          placeholder="Startup Category (Tech, Health, Education...)"
        />

        {errors.category && (
          <p className="text-red-500 mt-2 ml-5">{errors.category}</p>
        )}
      </div>

      <div>
        <label
          htmlFor="link"
          className="font-bold text-[18px] text-black uppercase"
        >
          Image URL
        </label>
        <Input
          id="link"
          name="link"
          className="border-[3px] border-black px-5 py-7 text-[18px] text-black font-semibold rounded-full mt-3 placeholder:text-black-300"
          required
          placeholder="Startup Image URL"
        />

        {errors.link && <p className="text-red-500 mt-2 ml-5">{errors.link}</p>}
      </div>

      <div data-color-mode="light">
        <label
          htmlFor="pitch"
          className="font-bold text-[18px] text-black uppercase"
        >
          Pitch
        </label>

        <MDEditor
          value={pitch}
          onChange={(value) => setPitch(value as string)}
          id="pitch"
          preview="edit"
          height={300}
          style={{ borderRadius: 20, overflow: "hidden" }}
          textareaProps={{
            placeholder:
              "Briefly describe your idea and what problem it solves",
          }}
          previewOptions={{
            disallowedElements: ["style"],
          }}
        />

        {errors.pitch && (
          <p className="text-red-500 mt-2 ml-5">{errors.pitch}</p>
        )}
      </div>

      <Button
        type="submit"
        className="bg-primary border-[4px] border-black rounded-full p-5 min-h-[70px] w-full font-bold text-[18px] text-white"
        disabled={isPending}
      >
        {isPending ? "Submitting..." : "Submit Your Pitch"}
        <Send className="size-6 ml-2" />
      </Button>
    </form>
  );
}

export default CreateStartupForm;
