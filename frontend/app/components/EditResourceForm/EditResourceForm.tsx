
"use client";

import { useState } from 'react';
import type { FormEvent } from 'react';
import { useRouter } from 'next/navigation';
import { updateResource } from '../../../lib/api/resources';
import type { Resource } from '../../../lib/types/resource';
import styles from '../AddResourceForm/AddResourceForm.module.scss';

interface EditResourceFormProps {
  resource: Resource;
}

export default function EditResourceForm({
  resource,
}: EditResourceFormProps) {
  const router = useRouter();

  const [title, setTitle] = useState(resource.title);
  const [url, setUrl] = useState(resource.url);
  const [description, setDescription] = useState(resource.description ?? '');
  const [tags, setTags] = useState(
    resource.tags.map((tag) => tag.name).join(', ')
  );
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const tagList = tags.split(',').map((tag) => tag.trim()).filter(Boolean);

  function closeForm() {
    router.push('/');
  }

  function removeTag(index: number) {
    setTags(tagList.filter((_, i) => i !== index).join(', '));
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError('');
    setIsLoading(true);

    try {
      await updateResource(resource.id, {
        title,
        url,
        description,
        tags: tagList,
      });

      router.push('/');
      router.refresh();
    } catch (error) {
      setError(
        error instanceof Error ? error.message : 'Unable to update resource'
      );
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className={styles.overlay}>
      <section className={styles.modal}>
        <header className={styles.header}>
          <div>
            <h1>Edit Resource</h1>
            <p>Update your resource details and keep the community informed.</p>
          </div>

          <button
            type="button"
            className={styles.closeButton}
            onClick={closeForm}
            aria-label="Close"
          >
            ×
          </button>
        </header>

        <form className={styles.form} onSubmit={handleSubmit}>
          <div className={styles.body}>
            <div className={styles.notice}>
              <span className={styles.noticeIcon}>ⓘ</span>
              <p>
                Your changes will be reflected immediately across the shared
                resource hub.
              </p>
            </div>

            <div className={styles.urlField}>
              <label htmlFor="url">
                <span>↗</span>
                Resource URL
                <small>REQUIRED</small>
              </label>

              <input
                id="url"
                type="url"
                value={url}
                onChange={(event) => setUrl(event.target.value)}
                placeholder="https://example.com/tool"
                required
              />
            </div>

            <div className={styles.fieldGrid}>
              <div className={styles.field}>
                <label htmlFor="title">
                  <span>T</span>
                  Title
                  <small>CLEAR & CONCISE</small>
                </label>

                <input
                  id="title"
                  value={title}
                  onChange={(event) => setTitle(event.target.value)}
                  placeholder="Enter a descriptive title"
                  required
                />
              </div>

              <div className={styles.field}>
                <label htmlFor="tags">
                  <span>#</span>
                  Tags
                  <small>MAX 5</small>
                </label>

                <input
                  id="tags"
                  value={tags}
                  onChange={(event) => setTags(event.target.value)}
                  placeholder="Add tags separated by commas"
                />

                {tagList.length > 0 && (
                  <div className={styles.tagList}>
                    {tagList.map((tag, index) => (
                      <span key={`${tag}-${index}`} className={styles.tag}>
                        {tag}
                        <button
                          type="button"
                          onClick={() => removeTag(index)}
                          aria-label={`Remove ${tag} tag`}
                        >
                          ×
                        </button>
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </div>

            <div className={styles.descriptionField}>
              <label htmlFor="description">
                <span>≡</span>
                Description
              </label>

              <textarea
                id="description"
                value={description}
                onChange={(event) => setDescription(event.target.value)}
                placeholder="What makes this resource useful for the team?"
                maxLength={500}
              />

              <div className={styles.descriptionMeta}>
                <span>Summarize the key takeaways.</span>
                <span>{description.length} / 500 characters</span>
              </div>
            </div>

            <div className={styles.tip}>
              <span className={styles.tipIcon}>ⓘ</span>
              <div>
                <strong>Keep It Updated</strong>
                <p>
                  Make sure the resource title, description, and tags accurately
                  reflect what other developers will find when they open it.
                </p>
              </div>
            </div>

            {error && (
              <p className={styles.error} role="alert">
                {error}
              </p>
            )}
          </div>

          <footer className={styles.footer}>
            <button
              type="button"
              className={styles.cancelButton}
              onClick={closeForm}
            >
              Cancel
            </button>

            <button
              type="submit"
              className={styles.submitButton}
              disabled={isLoading}
            >
              {isLoading ? 'Saving...' : 'Update Resource'}
            </button>
          </footer>
        </form>
      </section>
    </div>
  );
}
