import { useEffect, useRef, useState, type ChangeEvent } from 'react';
import { ImagePlus, Trash2, Upload } from 'lucide-react';
import {
  deletePhotoEntry,
  getPhotoEntry,
  savePhotoBlob,
  type StoredPhoto,
} from '../utils/photoStore';

interface CornerPhotoProps {
  storageKey: string;
}

export function CornerPhoto({ storageKey }: CornerPhotoProps) {
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [photo, setPhoto] = useState<StoredPhoto | null>(null);
  const [objectUrl, setObjectUrl] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    setLoading(true);
    setError(null);

    getPhotoEntry(storageKey)
      .then((stored) => {
        if (!active) return;
        setPhoto(stored);
      })
      .catch(() => {
        if (!active) return;
        setError('Could not load photo.');
      })
      .finally(() => {
        if (!active) return;
        setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [storageKey]);

  useEffect(() => {
    if (!photo) {
      setObjectUrl(null);
      return undefined;
    }
    const nextUrl = URL.createObjectURL(photo.blob);
    setObjectUrl(nextUrl);
    return () => {
      URL.revokeObjectURL(nextUrl);
    };
  }, [photo]);

  const handleFileChange = async (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    event.target.value = '';
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      setError('Choose an image file.');
      return;
    }

    setSaving(true);
    setError(null);
    try {
      const saved = await savePhotoBlob(storageKey, file);
      setPhoto(saved);
    } catch {
      setError('Could not save photo.');
    } finally {
      setSaving(false);
    }
  };

  const handleRemove = async () => {
    setError(null);
    try {
      await deletePhotoEntry(storageKey);
      setPhoto(null);
    } catch {
      setError('Could not remove photo.');
    }
  };

  return (
    <div className="flex flex-col items-start gap-1.5">
      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        onChange={handleFileChange}
        className="hidden"
        aria-label="Choose photo file"
      />

      {loading ? (
        <div className="w-28 h-28 sm:w-32 sm:h-32 lg:w-44 lg:h-44" />
      ) : objectUrl ? (
        <div className="anim-pop-in delay-1 group relative inline-block">
          <img
            src={objectUrl}
            alt="Section photo"
            className="block max-w-[130px] sm:max-w-[150px] lg:max-w-[210px] max-h-[130px] sm:max-h-[150px] lg:max-h-[210px] w-auto h-auto rounded-md object-contain"
          />

          <div className="absolute top-1.5 right-1.5 flex items-center gap-1 opacity-0 group-hover:opacity-100 group-focus-within:opacity-100 transition-opacity duration-200">
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              disabled={saving}
              aria-label="Change photo"
              title="Change photo"
              className="w-7 h-7 rounded-md bg-[#000000]/80 hover:bg-[#000000] border border-[#374151] text-[#E5E7EB] hover:text-[#FFFFFF] flex items-center justify-center cursor-pointer transition-colors"
            >
              <Upload className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={handleRemove}
              aria-label="Remove photo"
              title="Remove photo"
              className="w-7 h-7 rounded-md bg-[#000000]/80 hover:bg-[#000000] border border-[#374151] text-[#E5E7EB] hover:text-[#F87171] flex items-center justify-center cursor-pointer transition-colors"
            >
              <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>
      ) : (
        <button
          type="button"
          onClick={() => fileInputRef.current?.click()}
          disabled={saving}
          className="anim-pop-in delay-1 w-28 h-28 sm:w-32 sm:h-32 lg:w-44 lg:h-44 rounded-md border border-dashed border-[#262626] hover:border-[#006BFF] bg-[#0B0B0D] hover:bg-[#0F172A] text-[#60A5FA] hover:text-[#93C5FD] flex flex-col items-center justify-center gap-2 transition-all duration-300 ease-out cursor-pointer disabled:opacity-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#006BFF]"
        >
          <ImagePlus className="w-6 h-6 stroke-[1.5]" aria-hidden="true" />
          <span className="text-xs font-medium">{saving ? 'Saving...' : 'Add photo'}</span>
        </button>
      )}

      {error && (
        <p role="alert" className="text-xs text-[#F87171]">
          {error}
        </p>
      )}
    </div>
  );
}
