import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Award,
  Calendar,
  ExternalLink,
  FileText,
  ImagePlus,
  Music,
  Pencil,
  Plus,
  Trash2,
  Upload,
  X,
} from 'lucide-react';
import {
  deleteCertificateImage,
  getCertificateImage,
  loadCertificateMetadata,
  saveCertificateImage,
  saveCertificateMetadata,
} from '../utils/certStorage';
import SectionParisBackdrop from './SectionParisBackdrop';

const EMPTY_FORM = {
  title: '',
  organization: '',
  issueDate: '',
  imageDataUrl: '',
  fileType: '',
  fileName: '',
  credentialUrl: '',
  description: '',
};

export default function CertificatesSection() {
  const [certificates, setCertificates] = useState(() =>
    loadCertificateMetadata([])
  );
  const [filesById, setFilesById] = useState({});
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(EMPTY_FORM);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    let active = true;
    async function hydrateFiles() {
      const entries = await Promise.all(
        certificates.map(async (c) => [c.id, await getCertificateImage(c.id)])
      );
      if (!active) return;
      const map = {};
      entries.forEach(([id, dataUrl]) => {
        if (dataUrl) map[id] = dataUrl;
      });
      setFilesById(map);
    }
    hydrateFiles();
    return () => {
      active = false;
    };
  }, [certificates]);

  useEffect(() => {
    saveCertificateMetadata(certificates);
  }, [certificates]);

  const openAddModal = () => {
    setEditingId(null);
    setForm(EMPTY_FORM);
    setErrors({});
    setIsModalOpen(true);
  };

  const openEditModal = (cert) => {
    setEditingId(cert.id);
    setForm({
      title: cert.title,
      organization: cert.organization,
      issueDate: cert.issueDate,
      imageDataUrl: filesById[cert.id] || '',
      fileType: cert.fileType || '',
      fileName: cert.fileName || '',
      credentialUrl: cert.credentialUrl || '',
      description: cert.description || '',
    });
    setErrors({});
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setEditingId(null);
    setForm(EMPTY_FORM);
    setErrors({});
  };

  // Supports single or multiple PDF & image uploads
  const handleFileUpload = async (e) => {
    const selectedFiles = Array.from(e.target.files || []);
    if (!selectedFiles.length) return;

    if (selectedFiles.length === 1) {
      const file = selectedFiles[0];
      const reader = new FileReader();
      reader.onload = () => {
        setForm((prev) => ({
          ...prev,
          imageDataUrl: String(reader.result || ''),
          fileType: file.type,
          fileName: file.name,
          title: prev.title || file.name.replace(/\.[^/.]+$/, ''),
        }));
      };
      reader.readAsDataURL(file);
    } else {
      // Multiple files selected: immediately save each as a certificate card
      const created = await Promise.all(
        selectedFiles.map(
          (file, idx) =>
            new Promise((resolve) => {
              const reader = new FileReader();
              reader.onload = async () => {
                const id = `cert-${Date.now()}-${idx}`;
                const dataUrl = String(reader.result || '');
                await saveCertificateImage(id, dataUrl);
                resolve({
                  id,
                  dataUrl,
                  meta: {
                    id,
                    title: file.name.replace(/\.[^/.]+$/, ''),
                    organization: form.organization.trim() || 'Uploaded Certificate',
                    issueDate: form.issueDate.trim() || 'Uploaded',
                    fileType: file.type,
                    fileName: file.name,
                    credentialUrl: '',
                    description: '',
                    isPlaceholderRecord: false,
                  },
                });
              };
              reader.readAsDataURL(file);
            })
        )
      );

      setFilesById((prev) => {
        const next = { ...prev };
        created.forEach((item) => {
          next[item.id] = item.dataUrl;
        });
        return next;
      });
      setCertificates((prev) => [...created.map((c) => c.meta), ...prev]);
      closeModal();
    }
  };

  const validate = () => {
    const next = {};
    if (!form.title.trim()) next.title = 'Certificate title is required.';
    if (!form.organization.trim()) next.organization = 'Issuing organization is required.';
    if (!form.issueDate.trim()) next.issueDate = 'Issue date is required.';
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSave = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    const targetId = editingId || `cert-${Date.now()}`;

    if (form.imageDataUrl) {
      await saveCertificateImage(targetId, form.imageDataUrl);
      setFilesById((prev) => ({ ...prev, [targetId]: form.imageDataUrl }));
    }

    if (editingId) {
      setCertificates((prev) =>
        prev.map((c) =>
          c.id === editingId
            ? {
                ...c,
                title: form.title.trim(),
                organization: form.organization.trim(),
                issueDate: form.issueDate.trim(),
                fileType: form.fileType,
                fileName: form.fileName,
                credentialUrl: form.credentialUrl.trim(),
                description: form.description.trim(),
                isPlaceholderRecord: !form.imageDataUrl && c.isPlaceholderRecord,
              }
            : c
        )
      );
    } else {
      const newCert = {
        id: targetId,
        title: form.title.trim(),
        organization: form.organization.trim(),
        issueDate: form.issueDate.trim(),
        fileType: form.fileType,
        fileName: form.fileName,
        credentialUrl: form.credentialUrl.trim(),
        description: form.description.trim(),
        isPlaceholderRecord: !form.imageDataUrl,
      };
      setCertificates((prev) => [newCert, ...prev]);
    }

    closeModal();
  };

  const handleDelete = async (cert) => {
    const confirmed = window.confirm(
      `Remove "${cert.title}" from your certificates gallery?`
    );
    if (!confirmed) return;

    await deleteCertificateImage(cert.id);
    setFilesById((prev) => {
      const next = { ...prev };
      delete next[cert.id];
      return next;
    });
    setCertificates((prev) => prev.filter((c) => c.id !== cert.id));
  };

  return (
    <section
      id="certificates"
      style={{
        position: 'relative',
        overflow: 'hidden',
        background: 'linear-gradient(180deg, #101318 0%, #0d0e11 100%)',
      }}
    >
      <SectionParisBackdrop location="versailles" />

      <div className="section-shell">
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'space-between',
            alignItems: 'flex-end',
            gap: '1.25rem',
          }}
        >
          <div>
            <span className="section-eyebrow">Palace of Versailles at Night • Certifications</span>
            <h2 className="section-heading">MY CERTIFICATIONS</h2>
            <p className="section-subtitle">
              Upload single or multiple PDF and image certificates anytime using the + button.
              Uploaded files persist locally via IndexedDB &amp; localStorage.
            </p>
          </div>

          <button type="button" onClick={openAddModal} className="btn-gold">
            <Plus size={18} /> + ADD CERTIFICATE
          </button>
        </div>

        {certificates.length === 0 ? (
          <div
            className="cinematic-card"
            style={{
              marginTop: '2.1rem',
              padding: '3rem 1.5rem',
              textAlign: 'center',
              borderStyle: 'dashed',
              borderColor: 'var(--border-gold)',
            }}
          >
            <Award size={40} style={{ color: 'var(--gold)', marginBottom: '0.85rem' }} />
            <h3
              className="font-display"
              style={{ margin: '0 0 0.45rem', fontSize: '1.45rem', color: 'var(--cream)' }}
            >
              Your achievements will appear here.
            </h3>
            <p
              style={{
                margin: '0 auto 1.35rem',
                maxWidth: '460px',
                color: 'var(--cream-muted)',
                fontSize: '0.94rem',
              }}
            >
              Use the <strong>+ ADD CERTIFICATE</strong> button to upload your certificate images or
              PDFs with title, issuing organization, and date.
            </p>
            <button type="button" onClick={openAddModal} className="btn-gold">
              <Plus size={18} /> + ADD CERTIFICATE
            </button>
          </div>
        ) : (
        <div
          style={{
            marginTop: '2.1rem',
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(min(100%, 285px), 1fr))',
            gap: '1.4rem',
          }}
        >
          {certificates.map((cert) => {
            const uploadedData = filesById[cert.id];
            const isPdf =
              cert.fileType === 'application/pdf' ||
              (uploadedData && uploadedData.startsWith('data:application/pdf'));

            return (
              <motion.article
                key={cert.id}
                layout
                initial={{ opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                className="cinematic-card"
                style={{ overflow: 'hidden', display: 'flex', flexDirection: 'column' }}
              >
                {uploadedData ? (
                  isPdf ? (
                    <div
                      style={{
                        height: '170px',
                        background: 'rgba(16, 33, 28, 0.75)',
                        borderBottom: '1px solid var(--border-gold)',
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        justifyContent: 'center',
                        gap: '0.55rem',
                        padding: '1rem',
                        textAlign: 'center',
                      }}
                    >
                      <FileText size={34} style={{ color: 'var(--gold)' }} />
                      <span style={{ fontSize: '0.84rem', fontWeight: 600, color: 'var(--cream)' }}>
                        {cert.fileName || 'Certificate PDF'}
                      </span>
                      <a
                        href={uploadedData}
                        target="_blank"
                        rel="noreferrer"
                        className="btn-outline-gold"
                        style={{ padding: '0.32rem 0.75rem', fontSize: '0.75rem' }}
                      >
                        Preview PDF
                      </a>
                    </div>
                  ) : (
                    <div
                      style={{
                        height: '185px',
                        background: '#0d0e11',
                        borderBottom: '1px solid var(--border-gold)',
                        overflow: 'hidden',
                      }}
                    >
                      <img
                        src={uploadedData}
                        alt={cert.title}
                        style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                      />
                    </div>
                  )
                ) : (
                  <div
                    onClick={() => openEditModal(cert)}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => e.key === 'Enter' && openEditModal(cert)}
                    style={{
                      height: '140px',
                      background: 'linear-gradient(135deg, #16181f 0%, #10211c 100%)',
                      borderBottom: '1px dashed var(--border-gold)',
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: '0.4rem',
                      color: 'var(--cream-muted)',
                      cursor: 'pointer',
                      padding: '1rem',
                      textAlign: 'center',
                    }}
                  >
                    <ImagePlus size={26} style={{ color: 'var(--gold)' }} />
                    <span style={{ fontSize: '0.82rem', fontWeight: 700, color: 'var(--cream)' }}>
                      Placeholder Card
                    </span>
                    <span style={{ fontSize: '0.75rem' }}>
                      Click to upload PDF or image
                    </span>
                  </div>
                )}

                <div
                  style={{
                    padding: '1.25rem',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '0.5rem',
                    flexGrow: 1,
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: '0.5rem' }}>
                    <h3
                      className="font-display"
                      style={{ margin: 0, fontSize: '1.16rem', color: 'var(--cream)' }}
                    >
                      {cert.title}
                    </h3>
                    <Award size={18} style={{ color: 'var(--gold)', flexShrink: 0, marginTop: '2px' }} />
                  </div>

                  <div style={{ fontWeight: 600, fontSize: '0.89rem', color: 'var(--gold-soft)' }}>
                    {cert.organization}
                  </div>
                  <div
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '0.35rem',
                      fontSize: '0.8rem',
                      color: 'var(--cream-muted)',
                    }}
                  >
                    <Calendar size={14} /> {cert.issueDate}
                  </div>
                  {cert.description && (
                    <p
                      style={{
                        margin: '0.2rem 0 0',
                        fontSize: '0.86rem',
                        color: 'var(--cream-muted)',
                        lineHeight: 1.5,
                      }}
                    >
                      {cert.description}
                    </p>
                  )}

                  <div
                    style={{
                      marginTop: 'auto',
                      paddingTop: '0.8rem',
                      display: 'flex',
                      flexWrap: 'wrap',
                      gap: '0.5rem',
                      alignItems: 'center',
                    }}
                  >
                    {cert.credentialUrl && (
                      <a
                        href={cert.credentialUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="btn-outline-gold"
                        style={{ padding: '0.4rem 0.8rem', fontSize: '0.78rem' }}
                      >
                        Credential <ExternalLink size={13} />
                      </a>
                    )}
                    <button
                      type="button"
                      onClick={() => openEditModal(cert)}
                      className="btn-outline-gold"
                      style={{ padding: '0.4rem 0.78rem', fontSize: '0.78rem' }}
                    >
                      <Pencil size={13} /> Edit
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDelete(cert)}
                      className="btn-outline-gold"
                      style={{
                        padding: '0.4rem 0.78rem',
                        fontSize: '0.78rem',
                        color: '#f28b82',
                        borderColor: 'rgba(242, 139, 130, 0.35)',
                      }}
                    >
                      <Trash2 size={13} /> Delete
                    </button>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
        )}
      </div>

      {/* Add / Edit Certificate Modal */}
      <AnimatePresence>
        {isModalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            role="dialog"
            aria-modal="true"
            aria-label={editingId ? 'Edit Certificate' : 'Add Certificate'}
            style={{
              position: 'fixed',
              inset: 0,
              zIndex: 120,
              background: 'rgba(0, 0, 0, 0.78)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              padding: '1rem',
            }}
          >
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.97 }}
              className="cinematic-card"
              style={{
                width: '100%',
                maxWidth: '540px',
                maxHeight: '90vh',
                overflowY: 'auto',
                padding: '1.65rem',
                borderColor: 'var(--border-gold)',
              }}
            >
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  marginBottom: '1.2rem',
                }}
              >
                <h3
                  className="font-display"
                  style={{ margin: 0, fontSize: '1.45rem', color: 'var(--cream)' }}
                >
                  {editingId ? 'Edit Certificate' : 'Add Certificate'}
                </h3>
                <button
                  type="button"
                  onClick={closeModal}
                  aria-label="Close modal"
                  style={{
                    width: '34px',
                    height: '34px',
                    borderRadius: '50%',
                    border: '1px solid var(--border-gold)',
                    background: 'var(--charcoal)',
                    color: 'var(--cream)',
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    cursor: 'pointer',
                  }}
                >
                  <X size={17} />
                </button>
              </div>

              <form onSubmit={handleSave} style={{ display: 'grid', gap: '1rem' }} noValidate>
                <div>
                  <label style={labelStyle}>
                    Certificate Title <span style={{ color: 'var(--gold)' }}>*</span>
                  </label>
                  <input
                    type="text"
                    value={form.title}
                    onChange={(e) => setForm((p) => ({ ...p, title: e.target.value }))}
                    placeholder="e.g., Ethical Hacking"
                    style={inputStyle}
                  />
                  {errors.title && <div style={errorStyle}>{errors.title}</div>}
                </div>

                <div>
                  <label style={labelStyle}>
                    Issuing Organization <span style={{ color: 'var(--gold)' }}>*</span>
                  </label>
                  <input
                    type="text"
                    value={form.organization}
                    onChange={(e) => setForm((p) => ({ ...p, organization: e.target.value }))}
                    placeholder="e.g., Cisco Networking Academy"
                    style={inputStyle}
                  />
                  {errors.organization && <div style={errorStyle}>{errors.organization}</div>}
                </div>

                <div>
                  <label style={labelStyle}>
                    Issue Date <span style={{ color: 'var(--gold)' }}>*</span>
                  </label>
                  <input
                    type="text"
                    value={form.issueDate}
                    onChange={(e) => setForm((p) => ({ ...p, issueDate: e.target.value }))}
                    placeholder="e.g., March 2026"
                    style={inputStyle}
                  />
                  {errors.issueDate && <div style={errorStyle}>{errors.issueDate}</div>}
                </div>

                <div>
                  <label style={labelStyle}>
                    Certificate Upload (Image or PDF — supports multiple files)
                  </label>
                  <label
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: '0.55rem',
                      padding: '0.85rem',
                      borderRadius: '14px',
                      border: '1.5px dashed var(--border-gold)',
                      background: 'rgba(13, 14, 17, 0.72)',
                      color: 'var(--cream)',
                      cursor: 'pointer',
                      fontSize: '0.9rem',
                      fontWeight: 600,
                    }}
                  >
                    <Upload size={17} style={{ color: 'var(--gold)' }} />
                    <span>
                      {form.imageDataUrl
                        ? form.fileName || 'Change Uploaded File'
                        : 'Select Image or PDF (single or multiple)'}
                    </span>
                    <input
                      type="file"
                      accept="image/*,application/pdf"
                      multiple={!editingId}
                      onChange={handleFileUpload}
                      style={{ display: 'none' }}
                    />
                  </label>
                  {form.imageDataUrl && !form.imageDataUrl.startsWith('data:application/pdf') && (
                    <img
                      src={form.imageDataUrl}
                      alt="Certificate preview"
                      style={{
                        marginTop: '0.65rem',
                        width: '100%',
                        maxHeight: '160px',
                        objectFit: 'cover',
                        borderRadius: '12px',
                        border: '1px solid var(--border-gold)',
                      }}
                    />
                  )}
                </div>

                <div>
                  <label style={labelStyle}>Credential URL (optional)</label>
                  <input
                    type="url"
                    value={form.credentialUrl}
                    onChange={(e) => setForm((p) => ({ ...p, credentialUrl: e.target.value }))}
                    placeholder="https://..."
                    style={inputStyle}
                  />
                </div>

                <div>
                  <label style={labelStyle}>Description (optional)</label>
                  <textarea
                    rows={3}
                    value={form.description}
                    onChange={(e) => setForm((p) => ({ ...p, description: e.target.value }))}
                    placeholder="Key skills or highlights covered..."
                    style={{ ...inputStyle, resize: 'vertical' }}
                  />
                </div>

                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'flex-end',
                    gap: '0.75rem',
                    marginTop: '0.5rem',
                  }}
                >
                  <button type="button" onClick={closeModal} className="btn-outline-gold">
                    Cancel
                  </button>
                  <button type="submit" className="btn-gold">
                    Save
                  </button>
                </div>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

const labelStyle = {
  display: 'block',
  fontSize: '0.85rem',
  fontWeight: 600,
  color: 'var(--cream)',
  marginBottom: '0.35rem',
};

const inputStyle = {
  width: '100%',
  padding: '0.7rem 0.9rem',
  borderRadius: '12px',
  border: '1px solid var(--border-gold)',
  background: 'rgba(13, 14, 17, 0.85)',
  color: 'var(--cream)',
  fontFamily: 'var(--font-sans)',
  fontSize: '0.92rem',
  outline: 'none',
};

const errorStyle = {
  marginTop: '0.3rem',
  fontSize: '0.8rem',
  color: '#f28b82',
  fontWeight: 600,
};
