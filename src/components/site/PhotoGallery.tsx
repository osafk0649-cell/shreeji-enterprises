import { useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogTitle, DialogDescription } from "@/components/ui/dialog";

export function PhotoGallery({ images, title }: { images: string[]; title: string }) {
  const [index, setIndex] = useState<number | null>(null);
  const selected = index === null ? undefined : images[index];
  return <>
    <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
      {images.map((image, i) => <Button key={image} variant="ghost" onClick={() => setIndex(i)} aria-label={`View ${title} photo ${i + 1}`} className="h-auto overflow-hidden rounded-none p-0">
        <img src={image} alt={`${title} — photo ${i + 1}`} loading={i < 3 ? "eager" : "lazy"} className="aspect-[3/2] w-full object-cover" />
      </Button>)}
    </div>
    <Dialog open={selected !== undefined} onOpenChange={(open) => { if (!open) setIndex(null); }}>
      <DialogContent className="max-w-5xl">
        <DialogTitle>{title}</DialogTitle>
        <DialogDescription>{index === null ? "" : `${index + 1} / ${images.length}`}</DialogDescription>
        {selected && <img src={selected} alt={`${title} enlarged photo`} className="max-h-[65vh] w-full object-contain" />}
        <div className="flex justify-center gap-4">
          <Button variant="outline" size="icon" title="Previous photo" aria-label="Previous photo" onClick={() => setIndex((i) => ((i ?? 0) - 1 + images.length) % images.length)}><ArrowLeft /></Button>
          <Button variant="outline" size="icon" title="Next photo" aria-label="Next photo" onClick={() => setIndex((i) => ((i ?? 0) + 1) % images.length)}><ArrowRight /></Button>
        </div>
      </DialogContent>
    </Dialog>
  </>;
}