
"use client";

import React from 'react';
import { 
  Folder as FolderIcon, 
  File as FileIcon, 
  ChevronRight, 
  ChevronDown, 
  MoreVertical, 
  Download, 
  Plus, 
  Upload, 
  Search,
  FileText,
  Image as ImageIcon,
  FileSpreadsheet,
  Trash2,
  Edit2
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { 
  DropdownMenu, 
  DropdownMenuContent, 
  DropdownMenuItem, 
  DropdownMenuSeparator, 
  DropdownMenuTrigger 
} from '@/components/ui/dropdown-menu';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';
import { useAuth } from '@/hooks/use-auth';

interface ExplorerItem {
  id: string;
  name: string;
  type: 'folder' | 'file';
  fileType?: string;
  size?: string;
  uploadedBy?: string;
  uploadedAt?: string;
  children?: ExplorerItem[];
}

interface FileExplorerProps {
  data: ExplorerItem[];
  type: 'DRAWINGS' | 'CHECKLISTS';
}

const getFileIcon = (fileName: string) => {
  const ext = fileName.split('.').pop()?.toLowerCase();
  switch (ext) {
    case 'pdf': return <FileText className="text-red-500" />;
    case 'xlsx':
    case 'csv': return <FileSpreadsheet className="text-green-600" />;
    case 'jpg':
    case 'png':
    case 'webp': return <ImageIcon className="text-blue-500" />;
    case 'dwg': return <FileIcon className="text-orange-500" />;
    default: return <FileIcon className="text-slate-400" />;
  }
};

export function FileExplorer({ data, type }: FileExplorerProps) {
  const { user } = useAuth();
  const [expandedFolders, setExpandedFolders] = React.useState<Set<string>>(new Set([data[0]?.id]));
  const [searchQuery, setSearchQuery] = React.useState('');

  const toggleFolder = (id: string) => {
    const next = new Set(expandedFolders);
    if (next.has(id)) next.delete(id);
    else next.add(id);
    setExpandedFolders(next);
  };

  const isAdmin = user?.role === 'SUPER_ADMIN' || user?.role === 'PROJECT_ADMIN';

  const renderItem = (item: ExplorerItem, level = 0) => {
    const isExpanded = expandedFolders.has(item.id);
    const isFolder = item.type === 'folder';

    return (
      <div key={item.id}>
        <div 
          className={cn(
            "group flex items-center py-2 px-3 rounded-md hover:bg-muted/50 transition-colors cursor-pointer",
            level > 0 && "ml-4"
          )}
          onClick={() => isFolder && toggleFolder(item.id)}
        >
          <div className="flex items-center gap-3 flex-1 min-w-0">
            {isFolder ? (
              <>
                <div className="w-5 h-5 flex items-center justify-center">
                  {isExpanded ? <ChevronDown size={14} /> : <ChevronRight size={14} />}
                </div>
                <FolderIcon size={20} className="text-primary fill-primary/20 shrink-0" />
              </>
            ) : (
              <>
                <div className="w-5" />
                <div className="shrink-0">{getFileIcon(item.name)}</div>
              </>
            )}
            
            <div className="flex flex-col min-w-0">
              <span className={cn("text-sm truncate", isFolder ? "font-semibold" : "font-medium")}>
                {item.name}
              </span>
              {!isFolder && (
                <span className="text-[10px] text-muted-foreground flex items-center gap-2">
                  {item.size} • {item.uploadedAt} • By {item.uploadedBy}
                </span>
              )}
            </div>
          </div>

          <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
            {!isFolder && (
              <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground hover:text-primary">
                <Download size={16} />
              </Button>
            )}
            
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground">
                  <MoreVertical size={16} />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuItem className="gap-2">
                  <Download size={14} /> Download
                </DropdownMenuItem>
                {isAdmin && (
                  <>
                    <DropdownMenuItem className="gap-2">
                      <Edit2 size={14} /> Rename
                    </DropdownMenuItem>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem className="text-destructive focus:text-destructive gap-2">
                      <Trash2 size={14} /> Delete
                    </DropdownMenuItem>
                  </>
                )}
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>

        {isFolder && isExpanded && item.children && (
          <div className="ml-2 border-l border-muted-foreground/10">
            {item.children.map(child => renderItem(child, level + 1))}
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between gap-4 bg-muted/30 p-3 rounded-lg border">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
          <Input 
            placeholder={`Search ${type.toLowerCase()}...`} 
            className="pl-9 h-9 bg-background"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
        <div className="flex items-center gap-2">
          {isAdmin && (
            <>
              <Button variant="outline" size="sm" className="gap-2 bg-background shadow-sm">
                <Plus size={16} /> New Folder
              </Button>
              <Button size="sm" className="gap-2 shadow-sm bg-accent text-accent-foreground hover:bg-accent/90">
                <Upload size={16} /> Upload
              </Button>
            </>
          )}
        </div>
      </div>

      <div className="bg-card border rounded-xl overflow-hidden shadow-sm">
        <div className="p-4 bg-muted/20 border-b flex items-center justify-between">
          <h4 className="text-sm font-bold uppercase tracking-wider text-muted-foreground">Directory</h4>
          <Badge variant="outline" className="text-[10px]">{type}</Badge>
        </div>
        <div className="p-2 min-h-[400px]">
          {data.length > 0 ? (
            data.map(item => renderItem(item))
          ) : (
            <div className="flex flex-col items-center justify-center h-[300px] text-muted-foreground">
              <FolderIcon size={48} className="opacity-20 mb-3" />
              <p>No files or folders found in this project.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
