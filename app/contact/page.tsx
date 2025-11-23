/* eslint-disable react/no-unescaped-entities */
"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { useState } from "react";
import { Card } from "@/components/ui/Card";
import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";
import Link from "next/link";
import { useThemeStore } from "@/store/store";

const contactSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Invalid email address"),
  subject: z.string().min(5, "Subject must be at least 5 characters"),
});

type FormData = z.infer<typeof contactSchema>;

export default function ContactPage() {
  const [success, setSuccess] = useState(false);
  const { isDark } = useThemeStore();

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<FormData>({
    resolver: zodResolver(contactSchema),
  });

  const onSubmit = async (data: FormData) => {
    await new Promise((resolve) => setTimeout(resolve, 1500));
    console.log("Form Submitted:", data);
    setSuccess(true);
    reset();
    setTimeout(() => setSuccess(false), 4000);
  };

  return (
    <div
      className={`
        min-h-screen flex flex-col justify-center items-center p-6
        transition-all duration-700
        ${isDark ? "bg-black" : "bg-gray-50"}
      `}
    >
      <div className="w-full max-w-lg">
        <div className="mb-10 text-center">
          <Link
            href="/"
            className={`
              inline-flex items-center gap-2 text-sm font-medium transition-all duration-300
              ${
                isDark
                  ? "text-gray-400 hover:text-white"
                  : "text-gray-500 hover:text-gray-900"
              }
            `}
          >
            <span className="text-lg">←</span> Back Home
          </Link>

          <h1
            className={`mt-6 text-4xl md:text-5xl font-bold tracking-tight ${
              isDark ? "text-white" : "text-gray-900"
            }`}
          >
            Get in touch
          </h1>
          <p
            className={`mt-3 text-lg ${
              isDark ? "text-gray-400" : "text-gray-500"
            }`}
          >
            We'd love to hear from you.
          </p>
        </div>

        <Card className="relative overflow-hidden shadow-2xl">
          {success && (
            <div
              className={`
                absolute inset-0 z-20 flex flex-col items-center justify-center
                backdrop-blur-lg transition-all duration-500
                ${isDark ? "bg-black/80" : "bg-white/90"}
              `}
            >
              <div
                className={`
                  w-20 h-20 rounded-full flex items-center justify-center text-4xl font-bold mb-4
                  ${
                    isDark
                      ? "bg-green-500/20 text-green-400 border-2 border-green-500/50"
                      : "bg-green-100 text-green-600"
                  }
                `}
              >
                Checkmark
              </div>
              <p
                className={`text-2xl font-bold ${
                  isDark ? "text-white" : "text-gray-900"
                }`}
              >
                Message Sent!
              </p>
              <p
                className={`mt-2 ${isDark ? "text-gray-400" : "text-gray-600"}`}
              >
                Thanks for reaching out.
              </p>
            </div>
          )}

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            <Input
              label="Your Name"
              placeholder="Elon Musk"
              error={errors.name?.message}
              {...register("name")}
            />

            <Input
              label="Email Address"
              type="email"
              placeholder="elon@x.com"
              error={errors.email?.message}
              {...register("email")}
            />

            <Input
              label="Subject"
              placeholder="Let's build the future together"
              error={errors.subject?.message}
              {...register("subject")}
            />

            <div className="pt-4">
              <Button
                type="submit"
                className="w-full text-lg py-6 font-semibold"
                disabled={isSubmitting}
              >
                {isSubmitting ? (
                  <span className="flex items-center justify-center gap-3">
                    <span className="w-5 h-5 border-4 border-white/30 border-t-white rounded-full animate-spin" />
                    Sending Message...
                  </span>
                ) : (
                  "Send Message"
                )}
              </Button>
            </div>
          </form>
        </Card>

        <p
          className={`mt-8 text-center text-sm ${
            isDark ? "text-gray-500" : "text-gray-400"
          }`}
        >
          We usually reply within 24 hours
        </p>
      </div>
    </div>
  );
}
