import React, { useState, useMemo } from 'react';
import { Search, Upload, Trash2, Download, Image, Grid, List, X, Eye } from 'lucide-react';
import { AdminLayout } from '../../components/layout/AdminLayout';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { ConfirmModal } from '../../components/ui/Modal';
import { useData } from '../../context/DataContext';
import { useApp } from '../../context/AppContext';
import type { MediaFile } from '../../types';
import { cn } from '../../utils/cn';

const formatSize = (bytes: number) => {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
};

export const MediaPage: React.FC = () => {
  const { mediaFiles, setMediaFiles } = useData();
  const { addToast } = useApp();
  const [search, setSearch] = useState('');
  const [view, setView] = useState<'grid' | 'list'>('grid');
  const [selected, setSelected] = useState<string[]>([]);
  const [preview, setPreview] = useState<MediaFile | null>(null);
  const [deleteId, setDeleteId] = useState<string | null>(null);
  const [isDragging, setIsDragging] = useState(false);

  const filtered = useMemo(() =>
    mediaFiles.filter(f => !search || f.name.toLowerCase().includes(search.toLowerCase())),
    [mediaFiles, search]
  );

  const handleUpload = () => {
    const newFile: MediaFile = {
      id: Date.now().toString(),
      name: `uploaded-image-${Date.now()}.jpg`,
      url: `https://picsum.photos/300/300?random=${Date.now()}`,
      size: Math.floor(Math.random() * 500000) + 100000,
      type: 'image/jpeg',
      uploadedAt: new Date().toISOString().slice(0, 10),
    };
    setMediaFiles(prev => [newFile, ...prev]);
    addToast('success', 'File uploaded successfully');
  };

  const handleDelete = (id: string) => {
    setMediaFiles(prev => prev.filter(f => f.id !== id));
    setSelected(prev => prev.filter(s => s !== id));
    addToast('success', 'File deleted');
    setDeleteId(null);
  };

  const handleBulkDelete = () => {
    setMediaFiles(prev => prev.filter(f => !selected.includes(f.id)));
    addToast('success', `${selected.length} files deleted`);
    setSelected([]);
  };

  const toggleSelect = (id: string) => {
    setSelected(prev => prev.includes(id) ? prev.filter(s => s !== id) : [...prev, id]);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    addToast('info', 'File upload simulated (demo mode)');
    handleUpload();
  };

  const totalSize = mediaFiles.reduce((sum, f) => sum + f.size, 0);

  return (
    <AdminLayout title="Media Library" breadcrumbs={[{ label: 'Home' }, { label: 'Media' }]}>
      {/* Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-6">
        {[
          { label: 'Total Files', value: mediaFiles.length },
          { label: 'Images', value: mediaFiles.filter(f => f.type.startsWith('image')).length },
          { label: 'Total Size', value: formatSize(totalSize) },
          { label: 'Selected', value: selected.length },
        ].map(s => (
          <Card key={s.label} className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-indigo-50 dark:bg-indigo-900/20 flex items-center justify-center">
              <Image className="w-5 h-5 text-indigo-600" />
            </div>
            <div>
              <p className="text-xl font-bold text-gray-900 dark:text-white">{s.value}</p>
              <p className="text-xs text-gray-400">{s.label}</p>
            </div>
          </Card>
        ))}
      </div>

      {/* Upload Zone */}
      <div
        onDragOver={e => { e.preventDefault(); setIsDragging(true); }}
        onDragLeave={() => setIsDragging(false)}
        onDrop={handleDrop}
        className={cn(
          'border-2 border-dashed rounded-2xl p-8 text-center mb-6 transition-all duration-200',
          isDragging ? 'border-indigo-400 bg-indigo-50 dark:bg-indigo-900/20' : 'border-gray-200 dark:border-gray-700 hover:border-indigo-300 hover:bg-gray-50 dark:hover:bg-gray-800/50'
        )}
      >
        <div className="w-14 h-14 bg-indigo-100 dark:bg-indigo-900/30 rounded-2xl flex items-center justify-center mx-auto mb-3">
          <Upload className="w-7 h-7 text-indigo-600" />
        </div>
        <h3 className="text-base font-semibold text-gray-900 dark:text-white mb-1">
          {isDragging ? 'Drop files here' : 'Upload Media Files'}
        </h3>
        <p className="text-sm text-gray-400 mb-4">Drag and drop files here, or click to select</p>
        <Button size="sm" onClick={handleUpload} icon={<Upload className="w-4 h-4" />}>
          Choose Files
        </Button>
        <p className="text-xs text-gray-400 mt-2">Supports: JPG, PNG, GIF, SVG, PDF (Max 10MB)</p>
      </div>

      <Card padding="none">
        <div className="p-4 border-b border-gray-100 dark:border-gray-700 flex flex-col sm:flex-row gap-3">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search files..." className="w-full pl-9 pr-4 py-2.5 text-sm rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent" />
          </div>
          <div className="flex gap-2">
            {selected.length > 0 && (
              <Button variant="danger" size="sm" icon={<Trash2 className="w-4 h-4" />} onClick={handleBulkDelete}>
                Delete ({selected.length})
              </Button>
            )}
            <div className="flex border border-gray-200 dark:border-gray-700 rounded-xl overflow-hidden">
              <button onClick={() => setView('grid')} className={cn('p-2.5 transition-colors', view === 'grid' ? 'bg-indigo-600 text-white' : 'text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700')}>
                <Grid className="w-4 h-4" />
              </button>
              <button onClick={() => setView('list')} className={cn('p-2.5 transition-colors', view === 'list' ? 'bg-indigo-600 text-white' : 'text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700')}>
                <List className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        <div className="p-4">
          {view === 'grid' ? (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 xl:grid-cols-6 gap-3">
              {filtered.map(file => (
                <div
                  key={file.id}
                  className={cn(
                    'group relative aspect-square rounded-xl overflow-hidden border-2 transition-all cursor-pointer',
                    selected.includes(file.id) ? 'border-indigo-500 ring-2 ring-indigo-200 dark:ring-indigo-800' : 'border-transparent hover:border-gray-200 dark:hover:border-gray-600'
                  )}
                  onClick={() => toggleSelect(file.id)}
                >
                  <img src={file.url} alt={file.name} className="w-full h-full object-cover" />
                  {/* Overlay */}
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-colors" />
                  {/* Actions */}
                  <div className="absolute inset-0 flex items-center justify-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                    <button onClick={e => { e.stopPropagation(); setPreview(file); }} className="p-1.5 rounded-lg bg-white/90 text-gray-700 hover:bg-white transition-colors">
                      <Eye className="w-3.5 h-3.5" />
                    </button>
                    <button onClick={e => { e.stopPropagation(); setDeleteId(file.id); }} className="p-1.5 rounded-lg bg-red-500/90 text-white hover:bg-red-500 transition-colors">
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                  {selected.includes(file.id) && (
                    <div className="absolute top-2 left-2 w-5 h-5 bg-indigo-600 rounded-full flex items-center justify-center">
                      <svg className="w-3 h-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                  )}
                  {/* File name */}
                  <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/60 to-transparent p-2">
                    <p className="text-white text-[10px] truncate font-medium">{file.name}</p>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="space-y-1">
              {filtered.map(file => (
                <div key={file.id} className={cn('flex items-center gap-3 p-3 rounded-xl hover:bg-gray-50 dark:hover:bg-gray-700/30 cursor-pointer transition-colors', selected.includes(file.id) && 'bg-indigo-50 dark:bg-indigo-900/10')}>
                  <input type="checkbox" checked={selected.includes(file.id)} onChange={() => toggleSelect(file.id)} className="w-4 h-4 rounded border-gray-300 text-indigo-600" onClick={e => e.stopPropagation()} />
                  <img src={file.url} alt={file.name} className="w-10 h-10 rounded-lg object-cover flex-shrink-0" />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-gray-900 dark:text-white truncate">{file.name}</p>
                    <p className="text-xs text-gray-400">{formatSize(file.size)} • {file.type} • {file.uploadedAt}</p>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <button onClick={() => setPreview(file)} className="p-1.5 rounded-lg text-gray-400 hover:text-indigo-600 hover:bg-indigo-50 dark:hover:bg-indigo-900/20 transition-colors"><Eye className="w-4 h-4" /></button>
                    <button className="p-1.5 rounded-lg text-gray-400 hover:text-gray-600 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"><Download className="w-4 h-4" /></button>
                    <button onClick={() => setDeleteId(file.id)} className="p-1.5 rounded-lg text-gray-400 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors"><Trash2 className="w-4 h-4" /></button>
                  </div>
                </div>
              ))}
            </div>
          )}

          {filtered.length === 0 && (
            <div className="text-center py-12">
              <Image className="w-12 h-12 text-gray-300 dark:text-gray-600 mx-auto mb-3" />
              <p className="text-gray-400">No media files found</p>
            </div>
          )}
        </div>
      </Card>

      {/* Preview Modal */}
      {preview && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/80 backdrop-blur-sm" onClick={() => setPreview(null)} />
          <div className="relative max-w-2xl w-full bg-white dark:bg-gray-800 rounded-2xl shadow-2xl overflow-hidden">
            <div className="flex items-center justify-between p-4 border-b border-gray-200 dark:border-gray-700">
              <div>
                <p className="font-semibold text-gray-900 dark:text-white text-sm">{preview.name}</p>
                <p className="text-xs text-gray-400">{formatSize(preview.size)} • {preview.uploadedAt}</p>
              </div>
              <div className="flex items-center gap-2">
                <Button size="xs" variant="outline" icon={<Download className="w-3.5 h-3.5" />}>Download</Button>
                <button onClick={() => setPreview(null)} className="p-1.5 rounded-lg text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700"><X className="w-5 h-5" /></button>
              </div>
            </div>
            <img src={preview.url} alt={preview.name} className="w-full max-h-[500px] object-contain p-4" />
          </div>
        </div>
      )}

      <ConfirmModal
        isOpen={!!deleteId} onClose={() => setDeleteId(null)}
        onConfirm={() => deleteId && handleDelete(deleteId)}
        title="Delete File" message="Permanently delete this file? This cannot be undone."
        confirmText="Delete" type="danger"
      />
    </AdminLayout>
  );
};
