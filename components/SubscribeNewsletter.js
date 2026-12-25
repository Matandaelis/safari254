"use client";

import { useState, useEffect } from "react";
import { useFormState } from "react-dom";
import { subscribeAction } from "@/lib/actions";
import { SubmitBtn } from "./local-ui/SubmitBtn";
import { Mail, CheckCircle2 } from "lucide-react";

export function SubscribeNewsletter({ isSubscribed }) {
  const [state, dispatch] = useFormState(subscribeAction);
  const [error, setError] = useState();
  const [subscribed, setSubscribed] = useState(isSubscribed);

  useEffect(() => {
    if (state?.success === true) {
      setError();
      setSubscribed(true);
      localStorage.setItem("subscribed", "true");
    } else {
      setError(state?.error);
    }
  }, [state?.success, state?.error]);

  useEffect(() => {
    const isSub = localStorage.getItem("subscribed");
    if (isSub) {
      setSubscribed(true);
    }
  }, []);

  return (
    <section className="w-full bg-[#00224f] text-white py-12 px-4 sm:px-6 lg:px-8 border-t border-blue-950">
      <div className="max-w-4xl mx-auto text-center space-y-4">
        <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white">
          Save time, save money!
        </h2>
        <p className="text-sm sm:text-base text-gray-300 max-w-xl mx-auto leading-relaxed">
          Sign up and we&apos;ll send the best safari lodge deals, flight offers, and insider wilderness tips straight to your inbox.
        </p>

        <div className="pt-2 max-w-lg mx-auto">
          {subscribed ? (
            <div className="inline-flex items-center gap-2 rounded-[4px] bg-[#008009] px-4 py-2.5 text-sm font-bold text-white shadow-sm">
              <CheckCircle2 className="h-5 w-5" />
              <span>Thank you! You are subscribed to Matson Safaris secret deals.</span>
            </div>
          ) : (
            <form
              id="subscribe"
              action={dispatch}
              className="flex flex-col sm:flex-row gap-2 max-w-md mx-auto"
            >
              <div className="relative flex-1">
                <input
                  required
                  type="email"
                  name="subscribe-email"
                  autoComplete="email"
                  placeholder="Your email address"
                  className="w-full h-11 px-3.5 rounded-[4px] bg-white text-[#1a1a1a] text-sm placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-[#febb02]"
                />
              </div>

              <SubmitBtn
                formId="subscribe"
                customTitle={{
                  default: "Subscribe",
                  onSubmitting: "Subscribing...",
                }}
                className="h-11 px-6 rounded-[4px] bg-[#006ce4] hover:bg-[#0057b8] text-white font-bold text-sm shadow-sm shrink-0"
              />
            </form>
          )}

          {error && (
            <p className="text-xs text-red-400 mt-2 font-medium">
              {error}
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
