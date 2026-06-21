import { useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import {
  Upload,
  FileText,
  X,
  CheckCircle2,
  AlertCircle,
  Eye,
  Trash2,
  Download,
  ArrowRight,
  Sparkles,
  Shield,
  Zap,
} from 'lucide-react';
import { DashboardLayout } from '../components/layout/DashboardLayout';
import { Button } from '../components/common/Button';
import { AnimatedSection } from '../components/common/PageTransition';

export function ResumePage() {
  const [file, setFile] = useState<File | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [uploaded, setUploaded] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const navigate = useNavigate();

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  }, []);

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  }, []);

  const validateFile = (file: File): boolean => {
    const validTypes = ['application/pdf'];
    if (!validTypes.includes(file.type)) {
      setError('Please upload a PDF file');
      return false;
    }
    if (file.size > 10 * 1024 * 1024) {
      setError('File size must be less than 10MB');
      return false;
    }
    return true;
  };

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    setError(null);

    const droppedFile = e.dataTransfer.files[0];
    if (droppedFile && validateFile(droppedFile)) {
      setFile(droppedFile);
    }
  }, []);

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    setError(null);
    const selectedFile = e.target.files?.[0];
    if (selectedFile && validateFile(selectedFile)) {
      setFile(selectedFile);
    }
  };

  const handleUpload = async () => {
    if (!file) return;

    setUploading(true);
    await new Promise((resolve) => setTimeout(resolve, 2000));
    setUploading(false);
    setUploaded(true);
  };

  const handleRemove = () => {
    setFile(null);
    setUploaded(false);
    setError(null);
  };

  return (
    <DashboardLayout>
      <div className="page-container max-w-5xl mx-auto">
        {/* Header */}
        <AnimatedSection>
          <div className="mb-10">
            <div className="flex items-center gap-3 mb-4">
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.2, type: 'spring' }}
                className="w-12 h-12 rounded-xl bg-gradient-to-br from-emerald-500/20 to-cyan-500/20 flex items-center justify-center"
              >
                <Sparkles className="w-6 h-6 text-emerald-400" />
              </motion.div>
              <div>
                <h1 className="text-2xl sm:text-3xl font-display font-bold text-white">
                  Upload Your <span className="gradient-text">Resume</span>
                </h1>
                <p className="text-white/40 mt-1">
                  Get personalized interview questions based on your experience
                </p>
              </div>
            </div>
          </div>
        </AnimatedSection>

        <div className="grid lg:grid-cols-2 gap-6">
          {/* Upload Section */}
          <AnimatedSection>
            <div className="glass-card-hover p-6 relative overflow-hidden">
              <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-emerald-500/50 to-transparent" />

              <h2 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
                <Upload className="w-5 h-5 text-emerald-400" />
                Upload Resume
              </h2>

              {/* Drag and Drop Zone */}
              <label
                onDragOver={handleDragOver}
                onDragLeave={handleDragLeave}
                onDrop={handleDrop}
                className={`relative block w-full rounded-2xl border-2 border-dashed transition-all duration-500 cursor-pointer ${
                  isDragging
                    ? 'border-primary-500 bg-primary-500/10 scale-[1.02]'
                    : uploaded
                    ? 'border-emerald-500/50 bg-emerald-500/5'
                    : 'border-white/10 hover:border-white/20 bg-dark-800/30 hover:bg-dark-800/50'
                }`}
              >
                <input
                  type="file"
                  accept=".pdf"
                  onChange={handleFileSelect}
                  className="hidden"
                  disabled={uploaded}
                />

                <div className="p-10 text-center">
                  <AnimatePresence mode="wait">
                    {uploaded ? (
                      <motion.div
                        key="uploaded"
                        initial={{ scale: 0, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        transition={{ type: 'spring' }}
                        className="flex flex-col items-center"
                      >
                        <motion.div
                          initial={{ scale: 0 }}
                          animate={{ scale: 1 }}
                          transition={{ delay: 0.1, type: 'spring' }}
                          className="w-20 h-20 rounded-full bg-gradient-to-br from-emerald-500/20 to-cyan-500/20 flex items-center justify-center mb-4"
                        >
                          <CheckCircle2 className="w-10 h-10 text-emerald-400" />
                        </motion.div>
                        <p className="text-emerald-400 font-semibold text-lg">Upload Complete!</p>
                        <p className="text-sm text-white/40 mt-1">Your resume has been processed</p>
                      </motion.div>
                    ) : file ? (
                      <motion.div
                        key="file-selected"
                        initial={{ scale: 0, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        className="flex flex-col items-center"
                      >
                        <motion.div
                          animate={{ y: [0, -5, 0] }}
                          transition={{ duration: 2, repeat: Infinity }}
                          className="w-20 h-20 rounded-2xl bg-gradient-to-br from-primary-500/20 to-secondary-500/20 flex items-center justify-center mb-4"
                        >
                          <FileText className="w-10 h-10 text-primary-400" />
                        </motion.div>
                        <p className="text-white font-semibold text-lg">{file.name}</p>
                        <p className="text-sm text-white/40 mt-1">
                          {(file.size / 1024 / 1024).toFixed(2)} MB
                        </p>
                      </motion.div>
                    ) : (
                      <motion.div
                        key="upload"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="flex flex-col items-center"
                      >
                        <motion.div
                          animate={isDragging ? { scale: 1.2 } : { y: [0, -8, 0] }}
                          transition={{ duration: 2, repeat: Infinity }}
                          className={`w-20 h-20 rounded-2xl flex items-center justify-center mb-4 transition-colors ${
                            isDragging ? 'bg-primary-500/30' : 'bg-dark-700/50'
                          }`}
                        >
                          <Upload
                            className={`w-10 h-10 transition-colors ${
                              isDragging ? 'text-primary-400' : 'text-white/30'
                            }`}
                          />
                        </motion.div>
                        <p className="text-white font-semibold text-lg mb-1">
                          {isDragging ? 'Drop your file here' : 'Drag & drop your resume'}
                        </p>
                        <p className="text-sm text-white/40">or click to browse (PDF only)</p>
                        <p className="text-xs text-white/20 mt-4">Maximum file size: 10MB</p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </label>

              {/* Error Message */}
              {error && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mt-4 p-4 rounded-xl bg-rose-500/10 border border-rose-500/20 flex items-center gap-3"
                >
                  <AlertCircle className="w-5 h-5 text-rose-400" />
                  <span className="text-sm text-rose-400">{error}</span>
                </motion.div>
              )}

              {/* Action Buttons */}
              <div className="mt-6 flex gap-3">
                {file && !uploaded && (
                  <>
                    <Button
                      variant="ghost"
                      onClick={handleRemove}
                      icon={<Trash2 className="w-4 h-4" />}
                    >
                      Remove
                    </Button>
                    <Button
                      variant="primary"
                      onClick={handleUpload}
                      loading={uploading}
                      icon={<ArrowRight className="w-4 h-4" />}
                      iconPosition="right"
                      className="flex-1"
                    >
                      <span>Upload Resume</span>
                    </Button>
                  </>
                )}
                {uploaded && (
                  <>
                    <Button
                      variant="secondary"
                      onClick={handleRemove}
                      icon={<Trash2 className="w-4 h-4" />}
                    >
                      Remove
                    </Button>
                    <Button
                      variant="primary"
                      onClick={() => navigate('/interview/setup')}
                      icon={<ArrowRight className="w-4 h-4" />}
                      iconPosition="right"
                      className="flex-1"
                    >
                      <span>Start Interview</span>
                    </Button>
                  </>
                )}
              </div>
            </div>
          </AnimatedSection>

          {/* Preview Section */}
          <AnimatedSection>
            <div className="glass-card-hover p-6 h-full relative overflow-hidden">
              <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-cyan-500/50 to-transparent" />

              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-semibold text-white flex items-center gap-2">
                  <Eye className="w-5 h-5 text-cyan-400" />
                  Resume Preview
                </h2>
                {file && (
                  <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    className="text-white/40 hover:text-white transition-colors"
                  >
                    <Eye className="w-5 h-5" />
                  </motion.button>
                )}
              </div>

              <div className="bg-dark-800/50 rounded-2xl border border-white/5 h-80 flex items-center justify-center relative overflow-hidden">
                {file ? (
                  <div className="absolute inset-0 flex flex-col">
                    {/* Simulated PDF Preview */}
                    <div className="bg-dark-900 p-6 m-4 rounded-xl flex-1 overflow-hidden relative">
                      <div className="absolute top-4 right-4 w-3 h-3 rounded-full bg-rose-500/50" />
                      <div className="absolute top-4 right-10 w-3 h-3 rounded-full bg-amber-500/50" />
                      <div className="absolute top-4 right-16 w-3 h-3 rounded-full bg-emerald-500/50" />

                      <div className="space-y-3 pt-4">
                        <div className="h-5 bg-gradient-to-r from-primary-500/30 to-transparent rounded w-1/3" />
                        <div className="h-3 bg-white/10 rounded w-2/3" />
                        <div className="h-3 bg-white/5 rounded w-1/2" />
                        <div className="mt-6 h-3 bg-white/5 rounded w-full" />
                        <div className="h-3 bg-white/5 rounded w-5/6" />
                        <div className="h-3 bg-white/5 rounded w-4/5" />
                        <div className="mt-6 h-4 bg-gradient-to-r from-cyan-500/20 to-transparent rounded w-1/4" />
                        <div className="h-3 bg-white/5 rounded w-full" />
                        <div className="h-3 bg-white/5 rounded w-3/4" />
                        <div className="mt-6 h-4 bg-gradient-to-r from-emerald-500/20 to-transparent rounded w-1/4" />
                        <div className="h-3 bg-white/5 rounded w-full" />
                        <div className="h-3 bg-white/5 rounded w-2/3" />
                      </div>
                    </div>
                    <div className="p-3 text-center border-t border-white/5 bg-dark-900/50">
                      <p className="text-sm text-white/50">{file.name}</p>
                    </div>
                  </div>
                ) : (
                  <div className="text-center">
                    <motion.div
                      animate={{ y: [0, -8, 0] }}
                      transition={{ duration: 3, repeat: Infinity }}
                    >
                      <FileText className="w-16 h-16 text-white/10 mx-auto mb-4" />
                    </motion.div>
                    <p className="text-white/30">No resume uploaded yet</p>
                    <p className="text-sm text-white/20 mt-1">Upload a PDF to see preview</p>
                  </div>
                )}

                {/* Glow Effects */}
                {file && (
                  <>
                    <div className="absolute -top-20 -left-20 w-32 h-32 bg-primary-500/20 rounded-full blur-3xl" />
                    <div className="absolute -bottom-20 -right-20 w-32 h-32 bg-cyan-500/20 rounded-full blur-3xl" />
                  </>
                )}
              </div>

              {file && (
                <div className="mt-4 flex items-center justify-between">
                  <div className="flex items-center gap-2 text-sm text-white/40">
                    <FileText className="w-4 h-4" />
                    <span>{(file.size / 1024).toFixed(1)} KB</span>
                  </div>
                  <button className="text-sm text-primary-400 hover:text-primary-300 flex items-center gap-2 transition-colors">
                    <Download className="w-4 h-4" />
                    Download
                  </button>
                </div>
              )}
            </div>
          </AnimatedSection>
        </div>

        {/* Tips Section */}
        <AnimatedSection>
          <div className="glass-card p-6 mt-8">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-xl bg-amber-500/20 flex items-center justify-center">
                <Zap className="w-5 h-5 text-amber-400" />
              </div>
              <h3 className="text-lg font-semibold text-white">Tips for Best Results</h3>
            </div>
            <div className="grid sm:grid-cols-3 gap-6">
              {[
                {
                  num: '01',
                  title: 'Use PDF Format',
                  description: 'Ensure your resume is in PDF format for best compatibility.',
                  color: '#6366f1',
                },
                {
                  num: '02',
                  title: 'Keep it Updated',
                  description: 'Update your resume with recent projects and skills.',
                  color: '#06b6d4',
                },
                {
                  num: '03',
                  title: 'Be Specific',
                  description: 'Include specific technologies and accomplishments.',
                  color: '#10b981',
                },
              ].map((tip, index) => (
                <motion.div
                  key={tip.num}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="flex gap-4"
                >
                  <div
                    className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 font-bold text-lg"
                    style={{
                      background: `linear-gradient(135deg, ${tip.color}20, ${tip.color}10)`,
                      color: tip.color,
                    }}
                  >
                    {tip.num}
                  </div>
                  <div>
                    <h4 className="font-semibold text-white mb-1">{tip.title}</h4>
                    <p className="text-sm text-white/40">{tip.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </AnimatedSection>
      </div>
    </DashboardLayout>
  );
}
