import { useEffect, useRef } from "react";
import "./GoogleSignInButton.css";

const GOOGLE_CLIENT_ID = import.meta.env.VITE_GOOGLE_CLIENT_ID;
const SCRIPT_URL = "https://accounts.google.com/gsi/client";
let googleScriptPromise;

function loadGoogleIdentityServices() {
  if (window.google?.accounts?.id) return Promise.resolve();
  if (googleScriptPromise) return googleScriptPromise;

  googleScriptPromise = new Promise((resolve, reject) => {
    let script = document.querySelector(`script[src="${SCRIPT_URL}"]`);
    if (!script) {
      script = document.createElement("script");
      script.src = SCRIPT_URL;
      script.async = true;
      script.defer = true;
      document.head.appendChild(script);
    }

    script.addEventListener("load", resolve, { once: true });
    script.addEventListener("error", () => reject(new Error("Google sign-in could not load. Check your connection and try again.")), { once: true });
  });

  return googleScriptPromise;
}

export default function GoogleSignInButton({ onCredential, onError, disabled = false }) {
  const buttonRef = useRef(null);
  const onCredentialRef = useRef(onCredential);
  const onErrorRef = useRef(onError);

  useEffect(() => {
    onCredentialRef.current = onCredential;
    onErrorRef.current = onError;
  }, [onCredential, onError]);

  useEffect(() => {
    let active = true;
    if (!GOOGLE_CLIENT_ID) {
      onErrorRef.current?.("Google sign-in is not configured. Add VITE_GOOGLE_CLIENT_ID to the frontend environment.");
      return () => { active = false; };
    }

    loadGoogleIdentityServices()
      .then(() => {
        if (!active || !buttonRef.current) return;

        window.google.accounts.id.initialize({
          client_id: GOOGLE_CLIENT_ID,
          callback: (response) => {
            if (response.credential) onCredentialRef.current?.(response.credential);
            else onErrorRef.current?.("Google did not return a sign-in credential. Please try again.");
          },
        });
        buttonRef.current.replaceChildren();
        window.google.accounts.id.renderButton(buttonRef.current, {
          type: "standard",
          theme: "outline",
          size: "large",
          text: "continue_with",
          shape: "rectangular",
          width: Math.min(buttonRef.current.clientWidth || 320, 360),
        });
      })
      .catch((error) => {
        if (active) onErrorRef.current?.(error.message || "Google sign-in could not load.");
      });

    return () => { active = false; };
  }, []);

  return (
    <div
      ref={buttonRef}
      className="google-sign-in-button-slot"
      aria-label="Continue with Google"
      aria-disabled={disabled}
      style={disabled ? { opacity: 0.55, pointerEvents: "none" } : undefined}
    />
  );
}
