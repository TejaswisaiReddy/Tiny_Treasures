"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState, type FormEvent, type ReactNode, type SelectHTMLAttributes } from "react";
import { BottomNavigation } from "@/components/bottom-navigation";
import { ItemDialog } from "@/components/item-dialog";
import { ColorSwatch } from "@/components/color-swatch";
import { ListingPhotoUpload } from "@/components/listing-photo-upload";
import { conditionDescriptions, normalizeCondition } from "@/lib/listing-presentation";
import { useListingDraft } from "@/components/listing-draft-provider";
import { filterOptions } from "@/lib/product-filters";
import { listingNeedsSize, validateListing, type ListingDraft, type ListingErrors } from "@/lib/listing";
import { sampleListing } from "@/lib/listing-photo";
import { loadListing, saveListing } from "@/lib/saved-listing";
import { listingControlClass as controlClass, listingPrimaryClass } from "@/components/listing-styles";
import { PageHeader } from "@/components/page-header";

const demoNotice = "Demo: these are sample suggestions. Your photo is not analysed.";

function ListingField({ name, label, error, required = true, suggested = false, children }: { name: string; label: string; error?: string; required?: boolean; suggested?: boolean; children: ReactNode }) {
  return (
    <div className="min-w-0 space-y-2">
      <div className="flex flex-wrap items-center justify-between gap-x-2 gap-y-1">
        <label htmlFor={`listing-${name}`} className="block text-base">{label}{required && <span aria-hidden="true" className="text-brand"> *</span>}</label>
        {suggested && <span className="rounded-full bg-brand/5 px-2 py-0.5 text-xs font-medium text-brand">Suggested</span>}
      </div>
      {children}
      {error && <p id={`listing-${name}-error`} className="text-sm leading-5 text-red-700">{error}</p>}
    </div>
  );
}

// Native selects keep keyboard support. Only one decorative arrow is rendered.
function ListingSelect({ children, ...props }: SelectHTMLAttributes<HTMLSelectElement>) {
  return (
    <div className="relative">
      <select {...props} className={`${controlClass} appearance-none pr-9 disabled:cursor-not-allowed disabled:bg-gray-50 disabled:text-gray-500`}>{children}</select>
      <Image src="/images/sell/chevron.svg" alt="" width={21} height={21} className="pointer-events-none absolute top-1/2 right-3 -translate-y-1/2" />
    </div>
  );
}

export default function SellScreen() {
  const router = useRouter();
  const [draftNotice, setDraftNotice] = useState("");
  const { draft, setDraft, photos, setPhotos, suggested: suggestedFields, setSuggested: setSuggestedFields } = useListingDraft();
  const [errors, setErrors] = useState<ListingErrors>({});
  const [uploading, setUploading] = useState(false);
  const [dialog, setDialog] = useState<"ai" | "ai-failed" | "profile" | null>(null);
  const [aiBusy, setAiBusy] = useState(false);
  const needsSize = listingNeedsSize(draft.category);

  function update(name: keyof ListingDraft, value: string) {
    setDraft(current => ({ ...current, [name]: value, ...(name === "category" ? { size: "" } : {}) }));
    setErrors(current => ({ ...current, [name]: undefined, ...(name === "category" ? { size: undefined } : {}) }));
    // An edited field is no longer a suggestion.
    setSuggestedFields(current => new Set([...current].filter(field => field !== name && !(name === "category" && field === "size"))));
  }

  function fieldProps(name: keyof ListingDraft) {
    return {
      id: `listing-${name}`,
      name,
      value: draft[name],
      "aria-invalid": Boolean(errors[name]),
      "aria-describedby": errors[name] ? `listing-${name}-error` : undefined,
    };
  }

  useEffect(() => {
    if (!aiBusy) return;
    const timeout = window.setTimeout(() => {
      setAiBusy(false);
      if (new URLSearchParams(window.location.search).get("fail") === "1") {
        setDialog("ai-failed");
        return;
      }
      setDraft({ ...sampleListing });
      setErrors({});
      setSuggestedFields(new Set(Object.keys(sampleListing) as (keyof ListingDraft)[]));
      setDialog(null);
    }, 2500);
    return () => window.clearTimeout(timeout);
  }, [aiBusy, setDraft, setSuggestedFields]);

  function startAnalysis() {
    if (!photos.length) {
      setErrors(current => ({ ...current, photos: "Add at least one photo before using AI Auto-Fill." }));
      document.getElementById("listing-photos")?.focus();
      return;
    }
    setDialog("ai");
    setAiBusy(true);
  }

  function preview(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (uploading) return;
    const nextErrors = validateListing(draft, photos.length);
    setErrors(nextErrors);
    const firstError = Object.keys(nextErrors)[0];
    if (firstError) {
      document.getElementById(`listing-${firstError}`)?.focus();
      return;
    }
    router.push("/sell/preview");
  }

  return (
    <div className="mx-auto min-h-dvh w-full max-w-[430px] bg-white shadow-sm">
      <a href="#sell-content" className="sr-only focus:not-sr-only focus:block focus:p-3">Skip to listing form</a>
      <PageHeader title="List an Item" backHref="/" backLabel="Back to home">
        <Link href="/" aria-label="Close listing form" className="flex size-11 items-center justify-center rounded-full hover:bg-gray-50"><Image src="/images/sell/close.svg" alt="" width={14} height={14} className="size-3.5" /></Link>
      </PageHeader>

      <main id="sell-content" className="px-4 pt-4 pb-[calc(96px+env(safe-area-inset-bottom))]">
        <form onSubmit={preview} noValidate className="space-y-4">
          <div className="flex flex-wrap justify-between gap-2 text-sm text-brand"><button type="button" onClick={() => {
            try { const saved = loadListing(); if (saved) { setDraft({ ...saved.draft, condition: normalizeCondition(saved.draft.condition) }); setPhotos(saved.photos); setSuggestedFields(new Set()); setErrors({}); setDraftNotice("Saved draft restored."); } else setDraftNotice("No saved draft on this device yet."); }
            catch { setDraftNotice("Could not restore the saved draft. Browser storage may be unavailable or the draft damaged."); }
          }}>Restore saved draft</button><Link href="/sell/preview">View listing preview</Link></div>
          {draftNotice && <p role="status" className="text-sm text-gray-600">{draftNotice}</p>}
          <Link href="/sell/batch" className="flex min-h-12 items-center justify-between rounded-xl border border-brand/20 bg-brand/5 px-4 py-3 text-sm font-medium text-brand"><span>Selling a few things? List multiple items</span><span aria-hidden="true"> →</span></Link>
          <ListingPhotoUpload photos={photos} error={errors.photos} onBusyChange={setUploading}
            onChange={next => { setPhotos(next); setErrors(current => ({ ...current, photos: undefined })); }} />
          {uploading ? <p className="text-center text-sm text-gray-500">Preparing selected photos…</p> : <Link href="/sell/capture" className="flex min-h-12 items-center justify-center rounded-xl border border-brand px-4 py-3 font-medium text-brand hover:bg-brand-50">Take photos / Batch capture</Link>}

          <div className="space-y-2">
            <button type="button" onClick={startAnalysis} disabled={uploading} className="flex min-h-[60px] w-full items-center justify-center gap-2 rounded-xl bg-brand px-3 py-4 text-xl font-medium text-white shadow-sm hover:bg-brand/90 disabled:cursor-wait disabled:opacity-50">
              <Image src="/images/sell/sparkles.svg" alt="" width={22} height={22} className="shrink-0" />
              <span>AI Auto-Fill Listing</span>
            </button>
            {suggestedFields.size > 0 && <p role="status" className="text-xs leading-4 text-brand">{demoNotice}</p>}
          </div>

          <div className="space-y-4">
            <p className="text-xs leading-4 text-gray-500">Fields marked * are required.</p>
            <ListingField name="title" label="Title" error={errors.title} suggested={suggestedFields.has("title")}>
              <input {...fieldProps("title")} type="text" required maxLength={80} onChange={event => update("title", event.target.value)} placeholder="e.g. Blue Denim Jacket" className={controlClass} />
            </ListingField>

            <ListingField name="price" label="Price (€)" error={errors.price} suggested={suggestedFields.has("price")}>
              <div className="relative">
                <span aria-hidden="true" className="pointer-events-none absolute top-1/2 left-4 -translate-y-1/2 text-gray-600">€</span>
                <input {...fieldProps("price")} type="text" inputMode="decimal" required maxLength={9} onChange={event => update("price", event.target.value)} placeholder="0.00" className={`${controlClass} pl-9`} />
              </div>
            </ListingField>

            <div className="grid grid-cols-2 items-start gap-3">
              <ListingField name="category" label="Category" error={errors.category} suggested={suggestedFields.has("category")}>
                <ListingSelect {...fieldProps("category")} required onChange={event => update("category", event.target.value)}>
                  <option value="" disabled>Select</option>
                  {filterOptions.categories.map(category => <option key={category}>{category}</option>)}
                </ListingSelect>
              </ListingField>
              <ListingField name="size" label="Size" required={needsSize} error={errors.size} suggested={suggestedFields.has("size")}>
                <ListingSelect {...fieldProps("size")} aria-describedby={errors.size ? "listing-size-error size-hint" : "size-hint"} required={needsSize} disabled={!needsSize} onChange={event => update("size", event.target.value)}>
                  <option value="" disabled>{needsSize ? "Select" : "Not needed"}</option>
                  {filterOptions.sizes.map(size => <option key={size}>{size}</option>)}
                  {draft.size && draft.size !== "One size" && !filterOptions.sizes.some(size => size === draft.size) && <option>{draft.size}</option>}
                  <option>One size</option>
                </ListingSelect>
              </ListingField>
            </div>
            <p id="size-hint" className="text-xs leading-4 text-gray-500">{needsSize ? "Choose the size shown on the label." : "Size is only needed for clothes and accessories."}</p>

            <ListingField name="condition" label="Condition" error={errors.condition} suggested={suggestedFields.has("condition")}>
              <ListingSelect {...fieldProps("condition")} required onChange={event => update("condition", event.target.value)}>
                <option value="" disabled>Select condition</option>
                {filterOptions.conditions.map(condition => <option key={condition}>{condition}</option>)}
              </ListingSelect>
              <p className="text-xs leading-5 text-gray-500">{conditionDescriptions[draft.condition] || "Check for stains, holes, fading, and working fasteners before choosing."}</p>
            </ListingField>

            <ListingField name="description" label="Description" error={errors.description} suggested={suggestedFields.has("description")}>
              <textarea {...fieldProps("description")} required maxLength={2000} rows={4} onChange={event => update("description", event.target.value)} placeholder="Include the brand, condition and any signs of wear. What should the next family know?" className={`${controlClass} block min-h-28 resize-y leading-6`} />
            </ListingField>
            <div className="grid grid-cols-2 gap-3">
              <ListingField name="brand" label="Brand" required={false} suggested={suggestedFields.has("brand")}><input id="listing-brand" value={draft.brand ?? ""} list="listing-brands" maxLength={80} onChange={event => update("brand", event.target.value)} placeholder="e.g. H&M" className={controlClass} /><datalist id="listing-brands">{filterOptions.brands.map(brand => <option key={brand} value={brand} />)}<option value="Unbranded" /></datalist></ListingField>
              <ListingField name="color" label="Color" required={false} suggested={suggestedFields.has("color")}><div className="relative"><input id="listing-color" value={draft.color ?? ""} maxLength={80} onChange={event => update("color", event.target.value)} placeholder="e.g. Navy Black" className={`${controlClass} pr-10`} /><span className="pointer-events-none absolute top-1/2 right-4 flex -translate-y-1/2"><ColorSwatch color={draft.color} /></span></div></ListingField>
            </div>
            <p className="text-xs leading-5 text-gray-500">Use the brand on the label. Choose Unbranded when there is no brand, or leave it blank if you’re unsure.</p>
          </div>

          <div className="space-y-3">
            {Object.values(errors).some(Boolean) && <p role="alert" className="text-sm leading-5 text-red-700">Check the highlighted fields before previewing.</p>}
            <button type="submit" disabled={uploading} className={listingPrimaryClass}>{uploading ? "Preparing photos…" : "Preview Listing"}</button>
            <p className="text-center text-xs leading-4 text-gray-500">Preview before publishing. Your draft stays while you choose photos; refreshing or leaving Sell resets it.</p>
          </div>
        </form>
      </main>

      <BottomNavigation active="Sell" onUnavailable={() => setDialog("profile")} />
      {dialog === "ai" && <ItemDialog title="Analysing your photo…" onClose={() => { setAiBusy(false); setDialog(null); }}>
        <div className="space-y-4 text-center">
          <div aria-hidden="true" className="mx-auto size-12 animate-pulse rounded-full bg-brand/15 ring-4 ring-brand/10" />
          <p className="text-sm leading-6 text-gray-600">{demoNotice}</p>
          <button type="button" onClick={() => { setAiBusy(false); setDialog(null); }} className="min-h-12 w-full rounded-xl border border-brand px-4 py-3 font-medium text-brand">Cancel</button>
        </div>
      </ItemDialog>}
      {dialog === "ai-failed" && <ItemDialog title="Upload failed" onClose={() => setDialog(null)}>
        <p className="text-sm leading-6 text-gray-600">The demo upload could not be completed.</p>
        <div className="mt-5 space-y-3">
          <button type="button" onClick={() => { setDialog("ai"); setAiBusy(true); }} className="min-h-12 w-full rounded-xl bg-brand px-4 py-3 font-medium text-white">Retry</button>
          <button type="button" onClick={() => { try { saveListing(draft, photos); setDraftNotice("Draft saved on this device."); } catch { setDraftNotice("Could not save this draft."); } setDialog(null); }} className="min-h-12 w-full rounded-xl border border-brand px-4 py-3 font-medium text-brand">Save as draft</button>
          <button type="button" onClick={() => setDialog(null)} className="min-h-11 w-full text-sm text-brand">Enter manually</button>
        </div>
      </ItemDialog>}
      {dialog === "profile" && <ItemDialog title="Your profile" onClose={() => setDialog(null)}><p className="text-sm leading-6 text-gray-600">Your account will be available in a later step.</p></ItemDialog>}
    </div>
  );
}
