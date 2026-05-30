/** Normalize API payload into app document model */
export function mapDocumentFromApi(raw) {
  return {
    id: String(raw.id),
    name: raw.name,
    type: raw.type,
    size: raw.size,
    category: raw.category ?? 'Uncategorized',
    tags: raw.tags ?? [],
    uploadedAt: new Date(raw.uploadedAt ?? raw.uploaded_at ?? Date.now()),
    updatedAt: new Date(raw.updatedAt ?? raw.updated_at ?? Date.now()),
    description: raw.description ?? '',
    content: raw.content ?? null,
    starred: Boolean(raw.starred),
  }
}

export function mapDocumentsFromApi(payload) {
  const list = Array.isArray(payload) ? payload : payload?.data ?? payload?.documents ?? []
  return list.map(mapDocumentFromApi)
}

export function mapDocumentToApi(doc) {
  return {
    name: doc.name,
    description: doc.description,
    category: doc.category,
    tags: doc.tags,
    starred: doc.starred,
  }
}
