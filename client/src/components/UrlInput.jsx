import { useState } from "react";
import { shortenURL } from "../utils/api";

export default function UrlInput() {
  const [originalUrl, setOriginalUrl] = useState("");
  const [customAlias, setCustomAlias] = useState("");
  const [result, setResult] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await shortenURL({ originalUrl, customAlias });
      setResult(res.data);
    } catch (err) {
      alert("Something went wrong");
    }
  };

  return (
    <div className="p-6 bg-white rounded-2xl shadow-md text-center w-96">
      <h1 className="text-2xl font-bold mb-4">URL Shortener</h1>
      <form onSubmit={handleSubmit}>
        <input
          className="border p-2 w-full mb-3 rounded"
          placeholder="Enter long URL..."
          value={originalUrl}
          onChange={(e) => setOriginalUrl(e.target.value)}
          required
        />
        <input
          className="border p-2 w-full mb-3 rounded"
          placeholder="Custom alias (optional)"
          value={customAlias}
          onChange={(e) => setCustomAlias(e.target.value)}
        />
        <button className="bg-blue-600 text-white px-4 py-2 rounded">
          Shorten
        </button>
      </form>

      {result && (
        <div className="mt-5">
          <p>
            Short URL:{" "}
            <a href={result.shortUrl} className="text-blue-600" target="_blank" rel="noreferrer">
              {result.shortUrl}
            </a>
          </p>
          <img src={result.qrCode} alt="QR Code" className="mx-auto mt-3" />
        </div>
      )}
    </div>
  );
}