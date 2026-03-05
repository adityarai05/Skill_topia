import React, { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { getAllWords, saveWord, deleteWord, generateId } from "@/lib/storage";

const AdminWords: React.FC = () => {
  const [words, setWords] = useState<any[]>([]);
  const [editing, setEditing] = useState<any | null>(null);
  const [form, setForm] = useState({ word: "", gradeLevel: "1-2", meaning: "", exampleSentence: "", difficultyLevel: "easy", pronunciationAudioDataUrl: "" });

  useEffect(() => {
    setWords(getAllWords());
  }, []);

  const refresh = () => setWords(getAllWords());

  const toDataUrl = (file: File): Promise<string> => new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result));
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });

  const handleFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const f = e.target.files && e.target.files[0];
    if (!f) return;
    const data = await toDataUrl(f);
    setForm((s) => ({ ...s, pronunciationAudioDataUrl: data }));
  };

  const handleSave = () => {
    if (!form.word) return alert("Please enter a word.");
    const id = editing?.id || generateId();
    const item = { id, word: form.word.trim(), gradeLevel: form.gradeLevel, meaning: form.meaning, exampleSentence: form.exampleSentence, difficultyLevel: form.difficultyLevel, pronunciationAudioURL: form.pronunciationAudioDataUrl || null };
    saveWord(item as any);
    setForm({ word: "", gradeLevel: "1-2", meaning: "", exampleSentence: "", difficultyLevel: "easy", pronunciationAudioDataUrl: "" });
    setEditing(null);
    refresh();
  };

  const handleEdit = (w: any) => {
    setEditing(w);
    setForm({ word: w.word, gradeLevel: w.gradeLevel, meaning: w.meaning || "", exampleSentence: w.exampleSentence || "", difficultyLevel: w.difficultyLevel || "easy", pronunciationAudioDataUrl: w.pronunciationAudioURL || "" });
  };

  const handleDelete = (id: string) => {
    if (!confirm("Delete this word?")) return;
    deleteWord(id);
    refresh();
  };

  return (
    <section className="py-12">
      <div className="container max-w-4xl">
        <h1 className="text-2xl font-bold">Admin — Spell Bee Word Manager</h1>

        <div className="mt-6 rounded-lg border p-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <Label>Word</Label>
              <Input value={form.word} onChange={(e) => setForm((s) => ({ ...s, word: e.target.value }))} />
            </div>
            <div>
              <Label>Grade Level</Label>
              <Select value={form.gradeLevel} onValueChange={(v) => setForm((s) => ({ ...s, gradeLevel: v }))}>
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="1-2">Grade 1-2</SelectItem>
                  <SelectItem value="3-5">Grade 3-5</SelectItem>
                  <SelectItem value="6-7">Grade 6-7</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            <div>
              <Label>Meaning</Label>
              <Input value={form.meaning} onChange={(e) => setForm((s) => ({ ...s, meaning: e.target.value }))} />
            </div>
            <div>
              <Label>Example Sentence</Label>
              <Input value={form.exampleSentence} onChange={(e) => setForm((s) => ({ ...s, exampleSentence: e.target.value }))} />
            </div>
          </div>

          <div className="mt-4 grid gap-4 sm:grid-cols-2 items-end">
            <div>
              <Label>Difficulty</Label>
              <Select value={form.difficultyLevel} onValueChange={(v) => setForm((s) => ({ ...s, difficultyLevel: v }))}>
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="easy">Easy</SelectItem>
                  <SelectItem value="medium">Medium</SelectItem>
                  <SelectItem value="hard">Hard</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label>Pronunciation Audio (mp3/wav)</Label>
              <input type="file" accept="audio/*" onChange={handleFile} />
            </div>
          </div>

          <div className="mt-4 flex gap-2">
            <Button onClick={handleSave}>{editing ? "Update Word" : "Add Word"}</Button>
            {editing && <Button variant="outline" onClick={() => { setEditing(null); setForm({ word: "", gradeLevel: "1-2", meaning: "", exampleSentence: "", difficultyLevel: "easy", pronunciationAudioDataUrl: "" }); }}>Cancel</Button>}
          </div>
        </div>

        <div className="mt-6 space-y-3">
          {words.length === 0 && <p className="text-muted-foreground">No words yet.</p>}
          {words.map((w) => (
            <div key={w.id} className="rounded-lg border p-3 flex items-center justify-between">
              <div>
                <p className="font-semibold">{w.word} <span className="text-xs text-muted-foreground">({w.gradeLevel})</span></p>
                <p className="text-sm text-muted-foreground">{w.meaning}</p>
              </div>
              <div className="flex items-center gap-2">
                {w.pronunciationAudioURL && (
                  <Button variant="outline" onClick={() => new Audio(w.pronunciationAudioURL).play()}>Play</Button>
                )}
                <Button variant="ghost" onClick={() => handleEdit(w)}>Edit</Button>
                <Button variant="destructive" onClick={() => handleDelete(w.id)}>Delete</Button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AdminWords;
