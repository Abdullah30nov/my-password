"use client";
import { useMemo, useState } from "react";
import {
    Button, Dialog, DialogActions, DialogContent, DialogContentText, DialogTitle,
    IconButton, InputAdornment, TextField,
} from "@mui/material";
import ContentCopyIcon from "@mui/icons-material/ContentCopy";
import VisibilityIcon from "@mui/icons-material/Visibility";
import VisibilityOffIcon from "@mui/icons-material/VisibilityOff";
import DeleteOutlinedIcon from "@mui/icons-material/DeleteOutlined";
import SearchIcon from "@mui/icons-material/Search";
import LockOpenIcon from "@mui/icons-material/LockOpen";
import styles from "./index.module.scss";
import PersonOutlinedIcon from '@mui/icons-material/PersonOutlined';

export type Entry = { _id: string; platform: string; username: string; password: string };

type Props = {
    entries: Entry[];
    onDelete: (id: string) => void;
    notify: (msg: string, type?: "success" | "error") => void;
};

const COLORS = ["#6366f1", "#06b6d4", "#f59e0b", "#10b981", "#ef4444", "#8b5cf6", "#ec4899", "#0ea5e9"];
const colorFor = (s: string) => COLORS[[...s].reduce((a, c) => a + c.charCodeAt(0), 0) % COLORS.length];

export default function PasswordList({ entries, onDelete, notify }: Props) {
    const [shown, setShown] = useState<string | null>(null);
    const [query, setQuery] = useState("");
    const [toDelete, setToDelete] = useState<Entry | null>(null);

    const filtered = useMemo(() => {
        const q = query.toLowerCase();
        return entries.filter(
            (e) => e.platform.toLowerCase().includes(q) || (e.username || "").toLowerCase().includes(q)
        );
    }, [entries, query]);
    const copy = async (text: string, msg = "Password copy ho gaya") => {
        try {
            await navigator.clipboard.writeText(text);
            notify(msg);
        } catch {
            notify("Copy nahi hua", "error");
        }
    };

    return (
        <section className={styles.wrap}>
            <TextField
                placeholder="Search platform..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                fullWidth
                className={styles.search}
                slotProps={{
                    input: {
                        startAdornment: (
                            <InputAdornment position="start">
                                <SearchIcon />
                            </InputAdornment>
                        ),
                    },
                }}
            />

            {!filtered.length ? (
                <div className={styles.empty}>
                    <LockOpenIcon />
                    <p>{entries.length ? "Koi result nahi mila" : "Abhi koi password save nahi hai"}</p>
                </div>
            ) : (
                <div className={styles.list}>
                    {filtered.map((e) => (
                        <div key={e._id} className={styles.item}>
                            <div className={styles.avatar}>                {e.platform.charAt(0).toUpperCase()}
                            </div>
                            <div className={styles.info}>
                                <strong>{e.platform}</strong>
                                {e.username && <span className={styles.username}>{e.username}</span>}
                                <code>{shown === e._id ? e.password : "••••••••••"}</code>
                            </div>
                            <div className={styles.actions}>
                                <IconButton onClick={() => setShown(shown === e._id ? null : e._id)}>
                                    {shown === e._id ? <VisibilityOffIcon /> : <VisibilityIcon />}
                                </IconButton>
                                {e.username && (
                                    <IconButton title="Copy username" onClick={() => copy(e.username, "Username copy ho gaya")}>
                                        <PersonOutlinedIcon />
                                    </IconButton>
                                )}
                                <IconButton onClick={() => copy(e.password)}>
                                    <ContentCopyIcon />
                                </IconButton>
                                <IconButton color="error" onClick={() => setToDelete(e)}>
                                    <DeleteOutlinedIcon />
                                </IconButton>
                            </div>
                        </div>
                    ))}
                </div>
            )}

            <Dialog open={!!toDelete} onClose={() => setToDelete(null)} fullWidth maxWidth="xs">
                <DialogTitle>Delete karna hai?</DialogTitle>
                <DialogContent>
                    <DialogContentText>
                        <b>{toDelete?.platform}</b> ka password hamesha ke liye delete ho jayega.
                    </DialogContentText>
                </DialogContent>
                <DialogActions>
                    <Button onClick={() => setToDelete(null)}>Cancel</Button>
                    <Button
                        color="error"
                        variant="contained"
                        onClick={() => {
                            if (toDelete) onDelete(toDelete._id);
                            setToDelete(null);
                        }}
                    >
                        Delete
                    </Button>
                </DialogActions>
            </Dialog>
        </section>
    );
}