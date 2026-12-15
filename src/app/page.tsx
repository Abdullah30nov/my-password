"use client";
import { useCallback, useEffect, useState } from "react";
import { Alert, CssBaseline, Snackbar, ThemeProvider } from "@mui/material";
import theme from "@/lib/theme";
import Header from "@/components/Header";
import PasswordForm from "@/components/PasswordForm";
import PasswordList, { Entry } from "@/components/PasswordList";
import styles from "./page.module.scss";

type Toast = { msg: string; type: "success" | "error" };

export default function Home() {
  const [entries, setEntries] = useState<Entry[]>([]);
  const [toast, setToast] = useState<Toast | null>(null);

  const notify = useCallback((msg: string, type: Toast["type"] = "success") => setToast({ msg, type }), []);

  const load = useCallback(async () => {
    const res = await fetch("/api/vault");
    const data = await res.json().catch(() => null);
    setEntries(Array.isArray(data) ? data : []);
    if (!res.ok) notify(data?.error || "API error", "error");
  }, [notify]);

  useEffect(() => {
    load();
  }, [load]);

  const remove = async (id: string) => {
    const res = await fetch("/api/vault", {
      method: "DELETE",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id }),
    });
    notify(res.ok ? "Password delete ho gaya" : "Delete nahi hua", res.ok ? "success" : "error");
    load();
  };

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline enableColorScheme />
      <main className={styles.main}>
        <Header count={entries.length} />
        <PasswordForm onSaved={load} notify={notify} />
        <PasswordList entries={entries} onDelete={remove} notify={notify} />
        <Snackbar
          open={!!toast}
          autoHideDuration={2500}
          onClose={() => setToast(null)}
          anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
        >
          <Alert severity={toast?.type} variant="filled" onClose={() => setToast(null)}>
            {toast?.msg}
          </Alert>
        </Snackbar>
      </main>
    </ThemeProvider>
  );
}