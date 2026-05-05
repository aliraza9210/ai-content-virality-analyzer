import React, { useState, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Upload, Video, Image, FileText, Zap, TrendingUp, Play, X, CheckCircle } from 'lucide-react';
import { Platform, ContentType } from '../types';

interface UploadZoneProps {
  onAnalyze: (platform: Platform, contentType: ContentType, file: File | null, caption: string) => void;
}

const platforms: { id: Platform; name: string; color: string; icon: string }[] = [
  { id: 'TikTok', name: 'TikTok', color: 'from-pink-500 to-rose-500', icon: '🎵' },
  { id: 'Instagram', name: 'Instagram', color: 'from-purple-500 to-pink-500', icon: '📸' },
  { id: 'YouTube', name: 'YouTube', color: 'from-red-500 to-red-600', icon: '▶️' },
  { id: 'Twitter', name: 'Twitter / X', color: 'from-sky-500 to-blue-600', icon: '𝕏' },
];

const contentTypes: { id: ContentType; label: string; icon: React.ReactNode; desc: string }[] = [
  { id: 'video', label: 'Video', icon: <Video size={20} />, desc: 'MP4, MOV, AVI' },
  { id: 'image', label: 'Image', icon: <Image size={20} />, desc: 'JPG, PNG, GIF' },
  { id: 'text', label: 'Caption Only', icon: <FileText size={20} />, desc: 'Analyze text' },
];

export default function UploadZone({ onAnalyze }: UploadZoneProps) {
  const [selectedPlatform, setSelectedPlatform] = useState<Platform>('TikTok');
  const [contentType, setContentType] = useState<ContentType>('video');
  const [dragActive, setDragActive] = useState(false);
  const [uploadedFile, setUploadedFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [caption, setCaption] = useState('');
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setDragActive(false);
    const file = e.dataTransfer.files[0];
    if (file) handleFile(file);
  }, []);

  const handleFile = (file: File) => {
    setUploadedFile(file);
    if (file.type.startsWith('image/') || file.type.startsWith('video/')) {
      const url = URL.createObjectURL(file);
      setPreviewUrl(url);
    }
  };

  const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) handleFile(file);
  };

  const removeFile = () => {
    setUploadedFile(null);
    setPreviewUrl(null);
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const canAnalyze = contentType === 'text' ? caption.length > 10 : uploadedFile !== null || caption.length > 10;

  return (
    <div className="min-h-screen" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
      {/* Hero Section */}
      <div className="relative overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: 'url(/hero-bg.jpg)' }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-[#0a0a1a]" />

        <div className="relative z-10 max-w-6xl mx-auto px-6 pt-16 pb-24 text-center">
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md border border-white/20 rounded-full px-4 py-2 mb-8"
          >
            <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
            <span className="text-white/80 text-sm font-medium">AI-Powered Virality Engine — Live</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-6xl md:text-7xl font-black text-white mb-6 leading-tight"
          >
            Go <span className="bg-gradient-to-r from-purple-400 via-pink-400 to-orange-400 bg-clip-text text-transparent">Viral</span>
            <br />or Go Home
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-xl text-white/70 mb-12 max-w-2xl mx-auto leading-relaxed"
          >
            Upload your content and get an AI-powered virality score, hook analysis,
            caption optimization, and competitor insights — in seconds.
          </motion.p>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="flex flex-wrap justify-center gap-8 text-white/60 text-sm"
          >
            {[
              { label: 'Creators Analyzed', value: '2.4M+' },
              { label: 'Avg Score Improvement', value: '+38%' },
              { label: 'Viral Posts Generated', value: '847K' },
            ].map((stat) => (
              <div key={stat.label} className="flex items-center gap-3">
                <TrendingUp size={16} className="text-purple-400" />
                <span><strong className="text-white">{stat.value}</strong> {stat.label}</span>
              </div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Main Form */}
      <div className="bg-[#0a0a1a] min-h-screen">
        <div className="max-w-4xl mx-auto px-6 py-12">
          {/* Platform Selection */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="mb-8"
          >
            <h2 className="text-white font-bold text-lg mb-4 flex items-center gap-2">
              <span className="w-6 h-6 rounded-full bg-purple-500 text-white text-xs flex items-center justify-center font-bold">1</span>
              Choose Your Platform
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              {platforms.map((p) => (
                <motion.button
                  key={p.id}
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  onClick={() => setSelectedPlatform(p.id)}
                  className={`relative p-4 rounded-2xl border-2 transition-all duration-200 ${
                    selectedPlatform === p.id
                      ? 'border-purple-500 bg-purple-500/10'
                      : 'border-white/10 bg-white/5 hover:border-white/20'
                  }`}
                >
                  <div className="text-2xl mb-1">{p.icon}</div>
                  <div className="text-white font-semibold text-sm">{p.name}</div>
                  {selectedPlatform === p.id && (
                    <motion.div
                      layoutId="platform-indicator"
                      className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${p.color} opacity-10`}
                    />
                  )}
                  {selectedPlatform === p.id && (
                    <div className="absolute top-2 right-2">
                      <CheckCircle size={14} className="text-purple-400" />
                    </div>
                  )}
                </motion.button>
              ))}
            </div>
          </motion.div>

          {/* Content Type */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="mb-8"
          >
            <h2 className="text-white font-bold text-lg mb-4 flex items-center gap-2">
              <span className="w-6 h-6 rounded-full bg-purple-500 text-white text-xs flex items-center justify-center font-bold">2</span>
              Content Type
            </h2>
            <div className="flex gap-3">
              {contentTypes.map((ct) => (
                <button
                  key={ct.id}
                  onClick={() => { setContentType(ct.id); removeFile(); }}
                  className={`flex-1 flex items-center gap-3 p-4 rounded-2xl border-2 transition-all ${
                    contentType === ct.id
                      ? 'border-purple-500 bg-purple-500/10 text-white'
                      : 'border-white/10 bg-white/5 text-white/50 hover:border-white/20 hover:text-white/80'
                  }`}
                >
                  {ct.icon}
                  <div className="text-left">
                    <div className="font-semibold text-sm">{ct.label}</div>
                    <div className="text-xs opacity-60">{ct.desc}</div>
                  </div>
                </button>
              ))}
            </div>
          </motion.div>

          {/* Upload Zone */}
          {contentType !== 'text' && (
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="mb-8"
            >
              <h2 className="text-white font-bold text-lg mb-4 flex items-center gap-2">
                <span className="w-6 h-6 rounded-full bg-purple-500 text-white text-xs flex items-center justify-center font-bold">3</span>
                Upload Content
              </h2>

              <AnimatePresence mode="wait">
                {uploadedFile ? (
                  <motion.div
                    key="preview"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    className="relative rounded-3xl overflow-hidden border-2 border-purple-500/50 bg-black/40"
                  >
                    {contentType === 'image' && previewUrl ? (
                      <img src={previewUrl} alt="Upload preview" className="w-full max-h-64 object-cover" />
                    ) : contentType === 'video' && previewUrl ? (
                      <video src={previewUrl} className="w-full max-h-64 object-cover" controls />
                    ) : (
                      <div className="p-8 text-center">
                        <Video size={48} className="text-purple-400 mx-auto mb-3" />
                        <div className="text-white font-medium">{uploadedFile.name}</div>
                        <div className="text-white/50 text-sm">{(uploadedFile.size / 1024 / 1024).toFixed(1)} MB</div>
                      </div>
                    )}
                    <div className="absolute top-3 right-3">
                      <button
                        onClick={removeFile}
                        className="w-8 h-8 rounded-full bg-black/70 backdrop-blur-sm flex items-center justify-center text-white hover:bg-red-500/80 transition-colors"
                      >
                        <X size={14} />
                      </button>
                    </div>
                    <div className="p-4 flex items-center gap-3">
                      <CheckCircle size={16} className="text-green-400" />
                      <span className="text-green-400 text-sm font-medium">File ready for analysis</span>
                    </div>
                  </motion.div>
                ) : (
                  <motion.div
                    key="dropzone"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    onDragOver={(e) => { e.preventDefault(); setDragActive(true); }}
                    onDragLeave={() => setDragActive(false)}
                    onDrop={handleDrop}
                    onClick={() => fileInputRef.current?.click()}
                    className={`relative rounded-3xl border-2 border-dashed p-16 text-center cursor-pointer transition-all duration-200 ${
                      dragActive
                        ? 'border-purple-400 bg-purple-500/10 scale-[1.02]'
                        : 'border-white/20 bg-white/5 hover:border-purple-500/50 hover:bg-white/10'
                    }`}
                  >
                    <div className="flex flex-col items-center gap-4">
                      <div className={`w-16 h-16 rounded-2xl flex items-center justify-center transition-colors ${
                        dragActive ? 'bg-purple-500/30' : 'bg-white/10'
                      }`}>
                        <Upload size={28} className={dragActive ? 'text-purple-400' : 'text-white/50'} />
                      </div>
                      <div>
                        <div className="text-white font-semibold text-lg mb-1">
                          {dragActive ? 'Drop it!' : 'Drag & drop your content'}
                        </div>
                        <div className="text-white/50 text-sm">
                          or <span className="text-purple-400 underline">browse files</span>
                        </div>
                      </div>
                      <div className="text-white/30 text-xs">
                        {contentType === 'video' ? 'MP4, MOV, AVI up to 500MB' : 'JPG, PNG, GIF, WebP up to 50MB'}
                      </div>
                    </div>
                    <input
                      ref={fileInputRef}
                      type="file"
                      accept={contentType === 'video' ? 'video/*' : 'image/*'}
                      onChange={handleFileInput}
                      className="hidden"
                    />
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          )}

          {/* Caption Input */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7 }}
            className="mb-10"
          >
            <h2 className="text-white font-bold text-lg mb-4 flex items-center gap-2">
              <span className="w-6 h-6 rounded-full bg-purple-500 text-white text-xs flex items-center justify-center font-bold">
                {contentType === 'text' ? '3' : '4'}
              </span>
              Caption / Post Text <span className="text-white/40 font-normal text-sm ml-2">(optional but recommended)</span>
            </h2>
            <div className="relative">
              <textarea
                value={caption}
                onChange={(e) => setCaption(e.target.value)}
                placeholder={`Paste your ${selectedPlatform} caption here...\n\nExample: "POV: You just found the hack that changes everything 🤯 #fyp #viral"`}
                rows={4}
                className="w-full bg-white/5 border-2 border-white/10 rounded-2xl p-5 text-white placeholder-white/30 resize-none outline-none focus:border-purple-500/70 transition-colors text-sm leading-relaxed"
              />
              <div className="absolute bottom-4 right-4 text-white/30 text-xs">
                {caption.length} chars
              </div>
            </div>
          </motion.div>

          {/* Analyze Button */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 }}
          >
            <motion.button
              whileHover={canAnalyze ? { scale: 1.02 } : {}}
              whileTap={canAnalyze ? { scale: 0.98 } : {}}
              onClick={() => canAnalyze && onAnalyze(selectedPlatform, contentType, uploadedFile, caption)}
              disabled={!canAnalyze}
              className={`w-full py-5 rounded-2xl font-bold text-lg flex items-center justify-center gap-3 transition-all duration-300 ${
                canAnalyze
                  ? 'bg-gradient-to-r from-purple-600 via-pink-600 to-orange-500 text-white shadow-[0_0_40px_rgba(168,85,247,0.4)] hover:shadow-[0_0_60px_rgba(168,85,247,0.6)]'
                  : 'bg-white/10 text-white/30 cursor-not-allowed'
              }`}
            >
              <Zap size={22} />
              Analyze Virality Score
              {canAnalyze && <Play size={18} className="ml-1" />}
            </motion.button>
            {!canAnalyze && (
              <p className="text-center text-white/30 text-sm mt-3">
                {contentType === 'text' ? 'Enter at least 10 characters to analyze' : 'Upload a file or add a caption to continue'}
              </p>
            )}
          </motion.div>

          {/* Feature Pills */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1 }}
            className="flex flex-wrap gap-2 justify-center mt-10"
          >
            {['🎯 Hook Analysis', '📊 Virality Score', '✍️ Caption AI', '🎵 Trending Audio', '#️⃣ Hashtag Finder', '🏆 Competitor Intel'].map(f => (
              <span key={f} className="px-3 py-1.5 rounded-full bg-white/5 border border-white/10 text-white/50 text-xs">
                {f}
              </span>
            ))}
          </motion.div>
        </div>
      </div>
    </div>
  );
}
