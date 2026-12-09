
import { useState, useEffect } from "react";

function ModelNotes() {
  const [note, setNote] = useState("");
  const [notes, setNotes] = useState([]);

  // Sayfa açıldığında kayıtlı notları getir
  useEffect(() => {
    const savedNotes = localStorage.getItem("cardioriskNotes");

    if (savedNotes) {
      setNotes(JSON.parse(savedNotes));
    }
  }, []);

  // Yeni not kaydet
  const addNote = () => {
    if (note.trim() === "") {
      return;
    }

    const newNotes = [...notes, note];

    setNotes(newNotes);

    localStorage.setItem(
      "cardioriskNotes",
      JSON.stringify(newNotes)
    );

    setNote("");
  };

  // Not sil
  const deleteNote = (index) => {
    const updatedNotes = notes.filter(
      (_, i) => i !== index
    );

    setNotes(updatedNotes);

    localStorage.setItem(
      "cardioriskNotes",
      JSON.stringify(updatedNotes)
    );
  };

  return (
    <section className="notes-section">
      <h2>Model Analiz Notları</h2>

      <p>
        Model sonuçları hakkındaki proje notlarını kaydet.
      </p>

      <div className="note-input">
        <textarea
          value={note}
          onChange={(e) => setNote(e.target.value)}
          placeholder="Örneğin: Logistic Regression modeli daha yüksek Recall elde etti."
        />

        <button onClick={addNote}>
          Notu Kaydet
        </button>
      </div>

      <div className="notes-list">
        {notes.map((item, index) => (
          <div className="note-item" key={index}>
            <p>{item}</p>

            <button onClick={() => deleteNote(index)}>
              Sil
            </button>
          </div>
        ))}
      </div>
    </section>
  );
}

export default ModelNotes;
