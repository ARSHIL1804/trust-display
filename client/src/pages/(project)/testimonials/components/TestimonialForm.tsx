import { toast } from "sonner";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Rating, RatingButton } from "@/components/ui/shadcn-io/rating";
import { Textarea } from "@/components/ui/textarea";
import { useMutation } from "@tanstack/react-query";
import { communicationProxyService } from "@/services/communication-proxy.service";
import { createTestimonialSchema } from "@/lib/schemas";
import PreviewTestimonial from "./PreviewTestimonial";
import { useNavigate, useParams } from "react-router-dom";
import { cloudInaryService } from "@/services/cloudinary.service";
import type { CreateTestimonial, EditTestimonialData } from "@/lib/types";

export default function TestimonialForm({
  isEditMode = false,
  testimonialData,
}: {
  isEditMode ?: boolean
  testimonialData?: EditTestimonialData;
}) {
  console.log(testimonialData)
  const { projectId } = useParams();
  const navigate = useNavigate();
  const form = useForm<CreateTestimonial>({
    resolver: zodResolver(createTestimonialSchema),
    defaultValues: {
      authorName: testimonialData?.authorName,
      content: testimonialData?.content,
      source: testimonialData?.source ?? undefined,
      authorTitle: testimonialData?.authorTitle ?? undefined,
      authorCompany: testimonialData?.authorCompany ?? undefined,
      rating: testimonialData?.rating ?? undefined,
    },
  });

  async function createTestimonial(values: CreateTestimonial) {
    let imageUrl = "";
    if (values.authorProfilePic) {
      imageUrl = await cloudInaryService.upload(values.authorProfilePic);
    }

    const response = await communicationProxyService.post({
      url: "projects/testimonials",
      body: {
        ...values,
        authorProfilePic: imageUrl,
        projectId,
      },
    });
    return response;
  }

  async function editTestimonial(values: CreateTestimonial) {
    let imageUrl = "";
    if (values.authorProfilePic) {
      imageUrl = await cloudInaryService.upload(values.authorProfilePic);
    }

    const response = await communicationProxyService.patch({
      url: `projects/testimonials/${testimonialData?.id}`,
      body: {
        ...values,
        authorProfilePic: imageUrl,
        projectId,
      },
    });
    return response;
  }

  const mutation = useMutation({
    mutationFn: isEditMode ? editTestimonial : createTestimonial,
    onSuccess: () => {
      toast.success("Testimonial Created Successfully");
      navigate(-1);
    },
    onError: (error) => {
      console.log(error);
      toast.error("Operation failed");
    },
  });

  function onSubmit(values: CreateTestimonial) {
    console.log(values);
    mutation.mutate(values);
  }

  function canPreview() {
    const { authorName, content, rating, source } = form.watch(); // reactive
    const previewCheckSchema = z.object({
      authorName: z.string().min(4),
      content: z.string().min(8),
    });
    return previewCheckSchema.safeParse({ authorName, content, rating, source })
      .success;
  }

  return (
    <div className="grid grid-cols-12 gap-2">
      <div className="col-span-7">
        <Form {...form}>
          <form
            onSubmit={form.handleSubmit(onSubmit)}
            className="space-y-8 max-w-3xl"
          >
            <FormField
              control={form.control}
              name="authorName"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Author Name *</FormLabel>
                  <FormControl>
                    <Input placeholder="John Doe" type="text" {...field} />
                  </FormControl>

                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="authorProfilePic"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Profile Picture</FormLabel>
                  <FormControl>
                    <Input
                      type="file"
                      accept="image/*"
                      onChange={(e) => field.onChange(e.target.files?.[0])}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <div className="flex w-full gap-4">
              <FormField
                control={form.control}
                name="authorTitle"
                render={({ field }) => (
                  <FormItem className="flex-1">
                    <FormLabel>Author Tile</FormLabel>
                    <FormControl>
                      <Input
                        placeholder="e.g. Entrepreneur, CEO, Co-Founder, etc..."
                        type="text"
                        {...field}
                      />
                    </FormControl>

                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="authorCompany"
                render={({ field }) => (
                  <FormItem className="flex-1">
                    <FormLabel>Company</FormLabel>
                    <FormControl>
                      <Input
                        placeholder="e.g. OpenAI, ScaleAI, Twenty, etc..."
                        type="text"
                        {...field}
                      />
                    </FormControl>

                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            <FormField
              control={form.control}
              name="content"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Content *</FormLabel>
                  <FormControl>
                    <Textarea placeholder="Enter testimonial here" {...field} />
                  </FormControl>

                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="rating"
              render={({ field }) => (
                <FormItem className="flex flex-col items-start">
                  <FormLabel>Rating</FormLabel>
                  <FormControl className="w-full">
                    <Rating
                      value={field.value || 0}
                      onValueChange={field.onChange}
                    >
                      {Array.from({ length: 5 }).map((_, index) => (
                        <RatingButton className="text-yellow-500" key={index} />
                      ))}
                    </Rating>
                  </FormControl>
                  <FormDescription>Please provide your rating.</FormDescription>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="source"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Source</FormLabel>
                  <FormControl>
                    <Input
                      placeholder="X/Twitter, Instagram, Google review link"
                      type=""
                      {...field}
                    />
                  </FormControl>
                  <FormDescription>
                    This will maintain transparency and ensure the authenticity
                    of displayed testimonial.
                  </FormDescription>
                  <FormMessage />
                </FormItem>
              )}
            />
            <Button type="submit">
              {testimonialData ? "Save Changes" : "Create"}
            </Button>
          </form>
        </Form>
      </div>
      <div className="col-span-5 px-2 flex flex-col gap-2">
        <span>Preview</span>
        <div className="w-full min-h-[100px] border-2 rounded-lg flex justify-center items-center">
          {canPreview() ? (
            <PreviewTestimonial
              data={{
                authorName: form.getValues().authorName,
                content: form.getValues().content,
                authorTitle: form.getValues().authorTitle,
                authorCompany: form.getValues().authorCompany,
                rating: form.getValues().rating,
                authorProfilePic: form.getValues().authorProfilePic
                  ? URL.createObjectURL(
                      form.getValues().authorProfilePic as File
                    )
                  : testimonialData?.authorProfilePic ?? "",
              }}
            />
          ) : (
            <span className="">Fill the fields to preview</span>
          )}
        </div>
        <span className="text-xs text-muted-foreground">
          You can configure the design later
        </span>
      </div>
    </div>
  );
}
