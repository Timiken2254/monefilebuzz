import StudioEditor from '@grapesjs/studio-sdk/react';
import {
  flexComponent,
  canvasFullSize,
  rteProseMirror,
  tableComponent,
  swiperComponent,
  iconifyComponent,
  accordionComponent,
  listPagesComponent,
  fsLightboxComponent,
  layoutSidebarButtons,
  youtubeAssetProvider,
  lightGalleryComponent,
} from '@grapesjs/studio-sdk-plugins';
// @ts-ignore
import '@grapesjs/studio-sdk/style';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { supabase } from '@/integrations/supabase/client';
import { toast } from 'sonner';
import { ArrowLeft } from 'lucide-react';

const PageBuilderPage = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const pageId = searchParams.get('id');

  return (
    <div className="fixed inset-0 z-50 bg-background flex flex-col">
      {/* Toolbar */}
      <div className="h-12 border-b border-border flex items-center px-4 gap-3 bg-background shrink-0">
        <button
          onClick={() => navigate('/dashboard/pages')}
          className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
        >
          <ArrowLeft size={16} />
          Back to Pages
        </button>
      </div>

      {/* Editor */}
      <div className="flex-1 min-h-0">
        <StudioEditor
          options={{
            licenseKey: 'e5582ae34e1a4b7ca931a102a2d09fa900cdc342321142938646b095a2171582',
            theme: 'light',
            customTheme: {
              default: {
                colors: {
                  global: {
                    background1: 'rgba(245, 248, 250, 1)',
                    background2: 'rgba(230, 240, 250, 1)',
                    background3: 'rgba(255, 255, 255, 1)',
                    backgroundHover: 'rgba(225, 235, 245, 1)',
                    text: 'rgba(30, 42, 53, 1)',
                    border: 'rgba(200, 220, 240, 1)',
                    focus: 'rgba(100, 160, 255, 0.8)',
                    placeholder: 'rgba(140, 160, 180, 1)',
                  },
                  primary: {
                    background1: '#529bf0',
                    background3: '#82b8f5',
                    backgroundHover: '#3182e3',
                    text: 'rgba(255, 255, 255, 1)',
                  },
                  component: {
                    background1: 'rgba(180, 220, 250, 1)',
                    background2: 'rgba(140, 190, 240, 1)',
                    background3: 'rgba(100, 160, 230, 1)',
                    text: 'rgba(30, 42, 53, 1)',
                  },
                  selector: {
                    background1: 'rgba(90, 150, 230, 1)',
                    background2: 'rgba(160, 200, 250, 1)',
                    text: 'rgba(255, 255, 255, 1)',
                  },
                  symbol: {
                    background1: '#529bf0',
                    background2: '#4a8de6',
                    background3: '#407fdb',
                    text: 'rgba(255, 255, 255, 1)',
                  },
                },
              },
            },
            project: {
              type: 'web',
            },
            assets: {
              storageType: 'self',
              onUpload: async ({ files }) => {
                const results: { src: string }[] = [];
                for (const file of files) {
                  const filePath = `builder/${Date.now()}-${file.name}`;
                  const { error } = await supabase.storage
                    .from('files')
                    .upload(filePath, file, { upsert: true });
                  if (error) {
                    toast.error(`Upload failed: ${error.message}`);
                    continue;
                  }
                  const { data: urlData } = supabase.storage
                    .from('files')
                    .getPublicUrl(filePath);
                  results.push({ src: urlData.publicUrl });
                }
                return results;
              },
              onDelete: async ({ assets }) => {
                for (const asset of assets) {
                  const url = (asset as any).src || '';
                  const match = url.match(/\/files\/(.+)$/);
                  if (match) {
                    await supabase.storage.from('files').remove([match[1]]);
                  }
                }
              },
            },
            storage: {
              type: 'self',
              onSave: async ({ project }) => {
                if (!pageId) {
                  // Save to localStorage as fallback
                  localStorage.setItem('gjs-project-scratch', JSON.stringify(project));
                  toast.success('Project saved locally');
                  return;
                }
                const { error } = await supabase
                  .from('pages')
                  .update({
                    blocks: project as any,
                    updated_at: new Date().toISOString(),
                  })
                  .eq('id', pageId);
                if (error) toast.error(error.message);
                else toast.success('Page saved!');
              },
              onLoad: async () => {
                if (!pageId) {
                  const saved = localStorage.getItem('gjs-project-scratch');
                  return { project: saved ? JSON.parse(saved) : {} };
                }
                const { data, error } = await supabase
                  .from('pages')
                  .select('blocks')
                  .eq('id', pageId)
                  .single();
                if (error || !data?.blocks) return { project: {} };
                return { project: data.blocks as any };
              },
              autosaveChanges: 98,
              autosaveIntervalMs: 10000,
            },
            plugins: [
              flexComponent.init({}),
              canvasFullSize.init({}),
              rteProseMirror.init({}),
              tableComponent.init({}),
              swiperComponent.init({}),
              iconifyComponent.init({}),
              accordionComponent.init({}),
              listPagesComponent.init({}),
              fsLightboxComponent.init({}),
              layoutSidebarButtons.init({}),
              youtubeAssetProvider.init({}),
              lightGalleryComponent.init({}),
            ],
          }}
        />
      </div>
    </div>
  );
};

export default PageBuilderPage;
