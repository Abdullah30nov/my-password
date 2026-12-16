"use client";
import { useState } from "react";
import { Button, IconButton, InputAdornment, TextField } from "@mui/material";
import AddIcon from "@mui/icons-material/Add";
import AutorenewIcon from "@mui/icons-material/Autorenew";
import VisibilityIcon from "@mui/icons-material/Visibility";
import VisibilityOffIcon from "@mui/icons-material/VisibilityOff";
import LanguageIcon from "@mui/icons-material/Language";
import KeyIcon from "@mui/icons-material/Key";
import PersonOutlinedIcon from '@mui/icons-material/PersonOutlined';
import styles from "./index.module.scss";

const CHARS = "abcdefghijkmnopqrstuvwxyzABCDEFGHJKLMNPQRSTUVWXYZ23456789!@#$%^&*";
const generate = (len = 16) =>
  Array.from(crypto.getRandomValues(new Uint32Array(len)), (n) => CHARS[n % CHARS.length]).join("");

type Props = { onSaved: () => void; notify: (msg: string, type?: "success" | "error") => void };

export default function PasswordForm({ onSaved, notify }: Props) {
  const [platform, setPlatform] = useState("");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [show, setShow] = useState(false);
  const [busy, setBusy] = useState(false);

  const save = async () => {
    setBusy(true);
    const res = await fetch("/api/vault", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ platform, username, password }),
    });
    setBusy(false);
    if (!res.ok) {
      const d = await res.json().catch(() => null);
      return notify(d?.error || "Save nahi hua", "error");
    }
    setPlatform("");
    setUsername("");
    setPassword("");
    setShow(false);
    notify("Password save ho gaya");
    onSaved();
  };

  return (
    <section className={styles.card}>
      <h2>New password</h2>
      <div className={styles.fields}>
        <TextField
          label="Platform (e.g. Gmail)"
          value={platform}
          onChange={(e) => setPlatform(e.target.value)}
          fullWidth
          slotProps={{
            input: {
              startAdornment: (
                <InputAdornment position="start">
                  <LanguageIcon fontSize="small" />
                </InputAdornment>
              ),
            },
          }}
        />
        <TextField
          label="Username / Email"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          fullWidth
          slotProps={{
            input: {
              startAdornment: (
                <InputAdornment position="start">
                  <PersonOutlinedIcon fontSize="small" />
                </InputAdornment>
              ),
            },
          }}
        />
        <TextField
          label="Password"
          type={show ? "text" : "password"}
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          fullWidth
          slotProps={{
            input: {
              startAdornment: (
                <InputAdornment position="start">
                  <KeyIcon fontSize="small" />
                </InputAdornment>
              ),
              endAdornment: (
                <InputAdornment position="end">
                  <IconButton title="Generate" onClick={() => { setPassword(generate()); setShow(true); }}>
                    <AutorenewIcon />
                  </IconButton>
                  <IconButton edge="end" onClick={() => setShow(!show)}>
                    {show ? <VisibilityOffIcon /> : <VisibilityIcon />}
                  </IconButton>
                </InputAdornment>
              ),
            },
          }}
        />
      </div>
      <Button
        className={styles.save}
        variant="contained"
        size="large"
        startIcon={<AddIcon />}
        onClick={save}
        disabled={busy || !platform.trim() || !username.trim() || !password}
      >
        {busy ? "Saving..." : "Save"}
      </Button>
    </section>
  );
}