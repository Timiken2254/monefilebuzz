import { useState, useCallback } from "react";
import { motion, Reorder } from "framer-motion";
import {
  Link2, Type, Image, FileDown, Share2, Plus, Trash2, GripVertical,
  Save, Eye, ArrowLeft, ExternalLink, Instagram, Twitter, Youtube,
  Facebook, Github, Linkedin, Globe, MessageCircle,
} from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";

export interface Block {
  id: string;
  type: "link" | "text" | "image" | "file" | "social";
  data: Record<string, any>;
}

const SOCIAL_PLATFORMS = [
  { id: "instagram", label: "Instagram", icon: Instagram, placeholder: "https://instagram.com/username" },
  { id: "twitter", label: "X / Twitter", icon: Twitter, placeholder: "https://x.com/username" },
  { id: "youtube", label: "YouTube", icon: Youtube, placeholder: "https://youtube.com/@channel" },
  { id: "facebook", label: "Facebook", icon: Facebook, placeholder: "https://facebook.com/page" },
  { id: "github", label: "GitHub", icon: Github, placeholder: "https://github.com/username" },
  { id: "linkedin", label: "LinkedIn", icon: Linkedin, placeholder: "https://linkedin.com/in/username" },
  { id: "whatsapp", label: "WhatsApp", icon: MessageCircle, placeholder: "https://wa.me/1234567890" },
  { id: "website", label: "Website", icon: Globe, placeholder: "https://yoursite.com" },
];

const BLOCK_TYPES = [
  { type: "link" as const, label: "Link Button", icon: Link2, color: "bg-blue-50", iconColor: "text-blue-600" },
  { type: "text" as const, label: "Text Block", icon: Type, color: "bg-amber-50", iconColor: "text-amber-600" },
  { type: "image" as const, label: "Image", icon: Image, color: "bg-pink-50", iconColor: "text-pink-600" },
  { type: "file" as const, label: "File Download", icon: FileDown, color: "bg-emerald-50", iconColor: "text-emerald-600" },
  { type: "social" as const, label: "Social Icons", icon: Share2, color: "bg-violet-50", iconColor: "text-violet-600" },
];

const createBlock = (type: Block["type"]): Block => {
  const id = crypto.randomUUID();
  switch (type) {
    case "link": return { id, type, data: { label: "", url: "", style: "filled" } };
    case "text": return { id, type, data: { content: "", align: "center" } };
    case "image": return { id, type, data: { url: "", alt: "", caption: "" } };
    case "file": return { id, type, data: { label: "", downloadCode: "", description: "" } };
    case "social": return { id, type, data: { platforms: [] as { platform: string; url: string }[] } };
  }
};

interface BioPageEditorProps {
  page: any;
  onBack: () => void;
}

const BioPageEditor = ({ page, onBack }: BioPageEditorProps) => {
  const [blocks, setBlocks] = useState<Block[]>(() => {
    const raw = page.blocks;
    if (Array.isArray(raw) && raw.length > 0) return raw as Block[];
    return [];
  });
  const [saving, setSaving] = useState(false);
  const [showAddMenu, setShowAddMenu] = useState(false);

  const addBlock = (type: Block["type"]) => {
    setBlocks((prev) => [...prev, createBlock(type)]);
    setShowAddMenu(false);
  };

  const removeBlock = (id: string) => {
    setBlocks((prev) => prev.filter((b) => b.id !== id));
  };

  const updateBlockData = (id: string, data: Record<string, any>) => {
    setBlocks((prev) => prev.map((b) => (b.id === id ? { ...b, data: { ...b.data, ...data } } : b)));
  };

  const handleSave = async () => {
    setSaving(true);
    const { error } = await supabase
      .from("pages")
      .update({ blocks: blocks as any, updated_at: new Date().toISOString() })
      .eq("id", page.id);
    if (error) toast.error(error.message);
    else toast.success("Page saved!");
    setSaving(false);
  };

  const handlePublish = async () => {
    setSaving(true);
    const { error } = await supabase
      .from("pages")
      .update({ blocks: blocks as any, is_published: true, updated_at: new Date().toISOString() })
      .eq("id", page.id);
    if (error) toast.error(error.message);
    else toast.success("Page published!");
    setSaving(false);
  };

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <button onClick={onBack} className="p-2 rounded-xl hover:bg-[#F2F2F2] transition-colors">
            <ArrowLeft size={18} className="text-[#6B6B6B]" />
          </button>
          <div>
            <h1 className="text-xl font-display font-semibold text-[#0A0A0A]">{page.name}</h1>
            <p className="text-xs text-[#9B9B9B] font-body">monefile.buzz/p/{page.slug}</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <a href={`/p/${page.slug}`} target="_blank" rel="noopener"
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-medium text-[#6B6B6B] hover:bg-[#F2F2F2] transition-colors border border-[#E8E8E8]">
            <Eye size={14} /> Preview
          </a>
          <button onClick={handleSave} disabled={saving}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold bg-white text-[#0A0A0A] border border-[#E8E8E8] hover:bg-[#F2F2F2] transition-colors disabled:opacity-50">
            <Save size={14} /> Save
          </button>
          <button onClick={handlePublish} disabled={saving}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold bg-[#0A0A0A] text-white hover:bg-[#2A2A2A] transition-colors disabled:opacity-50">
            Publish
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Editor Panel */}
        <div className="space-y-4">
          <div className="bg-white rounded-2xl border border-[#EFEFEF] p-5">
            <h3 className="text-sm font-semibold text-[#0A0A0A] mb-4 font-body">Content Blocks</h3>

            {blocks.length === 0 ? (
              <div className="text-center py-8 text-sm text-[#9B9B9B]">
                No blocks yet. Add your first block below.
              </div>
            ) : (
              <Reorder.Group axis="y" values={blocks} onReorder={setBlocks} className="space-y-3">
                {blocks.map((block) => (
                  <Reorder.Item key={block.id} value={block}>
                    <BlockEditor block={block} onUpdate={updateBlockData} onRemove={removeBlock} />
                  </Reorder.Item>
                ))}
              </Reorder.Group>
            )}

            {/* Add Block */}
            <div className="mt-4 relative">
              <button onClick={() => setShowAddMenu(!showAddMenu)}
                className="w-full flex items-center justify-center gap-2 py-3 border-2 border-dashed border-[#E0E0E0] rounded-xl text-sm font-medium text-[#9B9B9B] hover:border-[#0A0A0A] hover:text-[#0A0A0A] transition-all">
                <Plus size={16} /> Add Block
              </button>
              {showAddMenu && (
                <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}
                  className="absolute left-0 right-0 mt-2 bg-white border border-[#E8E8E8] rounded-xl shadow-lg p-2 z-10">
                  {BLOCK_TYPES.map((bt) => (
                    <button key={bt.type} onClick={() => addBlock(bt.type)}
                      className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg hover:bg-[#F5F5F5] transition-colors text-left">
                      <div className={`w-8 h-8 rounded-lg ${bt.color} flex items-center justify-center`}>
                        <bt.icon size={14} className={bt.iconColor} />
                      </div>
                      <span className="text-sm font-medium text-[#0A0A0A]">{bt.label}</span>
                    </button>
                  ))}
                </motion.div>
              )}
            </div>
          </div>
        </div>

        {/* Live Preview */}
        <div className="lg:sticky lg:top-24 h-fit">
          <div className="bg-white rounded-2xl border border-[#EFEFEF] p-5">
            <h3 className="text-sm font-semibold text-[#0A0A0A] mb-4 font-body">Preview</h3>
            <div className="bg-[#F8F8F8] rounded-xl p-4 min-h-[400px]">
              <div className="max-w-sm mx-auto space-y-4">
                {/* Profile */}
                <div className="text-center pt-4 pb-2">
                  {page.avatar_url ? (
                    <img src={page.avatar_url} alt="" className="w-16 h-16 rounded-full mx-auto mb-3 object-cover" />
                  ) : (
                    <div className="w-16 h-16 rounded-full mx-auto mb-3 flex items-center justify-center text-white text-lg font-semibold"
                      style={{ backgroundColor: page.theme_color || "#0A0A0A" }}>
                      {(page.name || "P")[0].toUpperCase()}
                    </div>
                  )}
                  <h4 className="text-base font-semibold text-[#0A0A0A]">{page.name}</h4>
                  {page.description && <p className="text-xs text-[#8A8A8A] mt-1">{page.description}</p>}
                </div>

                {/* Blocks Preview */}
                {blocks.map((block) => (
                  <BlockPreview key={block.id} block={block} themeColor={page.theme_color || "#0A0A0A"} />
                ))}

                {/* Monefile Branding */}
                <div className="text-center pt-4 pb-2">
                  <span className="text-[10px] text-[#C0C0C0]">Powered by Monefile</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const inputClass = "w-full bg-[#FAFAFA] border border-[#E8E8E8] rounded-lg px-3 py-2 text-sm text-[#0A0A0A] placeholder:text-[#C0C0C0] focus:outline-none focus:ring-1 focus:ring-[#0A0A0A]/10 transition-all";

const BlockEditor = ({ block, onUpdate, onRemove }: { block: Block; onUpdate: (id: string, data: any) => void; onRemove: (id: string) => void }) => {
  const blockDef = BLOCK_TYPES.find((bt) => bt.type === block.type)!;

  return (
    <div className="bg-[#FAFAFA] border border-[#E8E8E8] rounded-xl p-4 group">
      <div className="flex items-center gap-2 mb-3">
        <GripVertical size={14} className="text-[#C0C0C0] cursor-grab" />
        <div className={`w-6 h-6 rounded-md ${blockDef.color} flex items-center justify-center`}>
          <blockDef.icon size={12} className={blockDef.iconColor} />
        </div>
        <span className="text-xs font-medium text-[#6B6B6B] flex-1">{blockDef.label}</span>
        <button onClick={() => onRemove(block.id)} className="p-1 rounded-lg hover:bg-red-50 transition-colors opacity-0 group-hover:opacity-100">
          <Trash2 size={13} className="text-[#C0C0C0] hover:text-red-500" />
        </button>
      </div>

      {block.type === "link" && (
        <div className="space-y-2">
          <input className={inputClass} placeholder="Button label" value={block.data.label || ""} onChange={(e) => onUpdate(block.id, { label: e.target.value })} />
          <input className={inputClass} placeholder="https://example.com" value={block.data.url || ""} onChange={(e) => onUpdate(block.id, { url: e.target.value })} />
          <div className="flex gap-1">
            {(["filled", "outline", "ghost"] as const).map((s) => (
              <button key={s} onClick={() => onUpdate(block.id, { style: s })}
                className={`flex-1 py-1.5 rounded-lg text-[10px] font-medium transition-all ${block.data.style === s ? "bg-[#0A0A0A] text-white" : "bg-white border border-[#E8E8E8] text-[#6B6B6B]"}`}>
                {s.charAt(0).toUpperCase() + s.slice(1)}
              </button>
            ))}
          </div>
        </div>
      )}

      {block.type === "text" && (
        <textarea className={`${inputClass} resize-none h-20`} placeholder="Write something..." value={block.data.content || ""}
          onChange={(e) => onUpdate(block.id, { content: e.target.value })} />
      )}

      {block.type === "image" && (
        <div className="space-y-2">
          <input className={inputClass} placeholder="Image URL" value={block.data.url || ""} onChange={(e) => onUpdate(block.id, { url: e.target.value })} />
          <input className={inputClass} placeholder="Caption (optional)" value={block.data.caption || ""} onChange={(e) => onUpdate(block.id, { caption: e.target.value })} />
        </div>
      )}

      {block.type === "file" && (
        <div className="space-y-2">
          <input className={inputClass} placeholder="Button label (e.g. Download Ebook)" value={block.data.label || ""} onChange={(e) => onUpdate(block.id, { label: e.target.value })} />
          <input className={inputClass} placeholder="File download code" value={block.data.downloadCode || ""} onChange={(e) => onUpdate(block.id, { downloadCode: e.target.value })} />
          <input className={inputClass} placeholder="Description (optional)" value={block.data.description || ""} onChange={(e) => onUpdate(block.id, { description: e.target.value })} />
        </div>
      )}

      {block.type === "social" && (
        <div className="space-y-2">
          {SOCIAL_PLATFORMS.map((sp) => {
            const platforms: { platform: string; url: string }[] = block.data.platforms || [];
            const existing = platforms.find((p) => p.platform === sp.id);
            return (
              <div key={sp.id} className="flex items-center gap-2">
                <sp.icon size={14} className="text-[#6B6B6B] shrink-0" />
                <input className={`${inputClass} text-xs`} placeholder={sp.placeholder} value={existing?.url || ""}
                  onChange={(e) => {
                    const url = e.target.value;
                    const updated = url
                      ? [...platforms.filter((p) => p.platform !== sp.id), { platform: sp.id, url }]
                      : platforms.filter((p) => p.platform !== sp.id);
                    onUpdate(block.id, { platforms: updated });
                  }} />
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

const BlockPreview = ({ block, themeColor }: { block: Block; themeColor: string }) => {
  switch (block.type) {
    case "link":
      if (!block.data.label) return null;
      const styles: Record<string, string> = {
        filled: `text-white`,
        outline: `bg-transparent border-2 text-[#0A0A0A]`,
        ghost: `bg-transparent text-[#0A0A0A] underline`,
      };
      return (
        <a href={block.data.url || "#"} target="_blank" rel="noopener"
          className={`block w-full text-center py-3 rounded-xl text-sm font-semibold transition-all ${styles[block.data.style] || styles.filled}`}
          style={block.data.style === "filled" ? { backgroundColor: themeColor } : block.data.style === "outline" ? { borderColor: themeColor, color: themeColor } : { color: themeColor }}>
          {block.data.label}
        </a>
      );

    case "text":
      return block.data.content ? (
        <p className="text-sm text-[#4A4A4A] leading-relaxed text-center whitespace-pre-wrap">{block.data.content}</p>
      ) : null;

    case "image":
      return block.data.url ? (
        <div>
          <img src={block.data.url} alt={block.data.alt || ""} className="w-full rounded-xl object-cover" />
          {block.data.caption && <p className="text-xs text-[#9B9B9B] text-center mt-1.5">{block.data.caption}</p>}
        </div>
      ) : null;

    case "file":
      return block.data.label ? (
        <a href={block.data.downloadCode ? `/f/${block.data.downloadCode}` : "#"} target="_blank" rel="noopener"
          className="flex items-center gap-3 p-3 rounded-xl bg-white border border-[#E8E8E8] hover:shadow-sm transition-all">
          <div className="w-10 h-10 rounded-lg bg-emerald-50 flex items-center justify-center">
            <FileDown size={16} className="text-emerald-600" />
          </div>
          <div className="flex-1">
            <p className="text-sm font-medium text-[#0A0A0A]">{block.data.label}</p>
            {block.data.description && <p className="text-xs text-[#9B9B9B]">{block.data.description}</p>}
          </div>
          <ExternalLink size={14} className="text-[#C0C0C0]" />
        </a>
      ) : null;

    case "social": {
      const platforms: { platform: string; url: string }[] = block.data.platforms || [];
      if (platforms.length === 0) return null;
      return (
        <div className="flex items-center justify-center gap-3">
          {platforms.map((p) => {
            const def = SOCIAL_PLATFORMS.find((sp) => sp.id === p.platform);
            if (!def) return null;
            return (
              <a key={p.platform} href={p.url} target="_blank" rel="noopener"
                className="w-10 h-10 rounded-full bg-white border border-[#E8E8E8] flex items-center justify-center hover:shadow-sm transition-all">
                <def.icon size={16} className="text-[#4A4A4A]" />
              </a>
            );
          })}
        </div>
      );
    }

    default:
      return null;
  }
};

export default BioPageEditor;
