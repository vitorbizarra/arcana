"use client";

import Image from "next/image";
import { useEffect, useId, useRef, useState } from "react";
import { download } from "@/lib/download";
import type { Excerpt } from "@/lib/readings/excerpts";
import { canShare, drawStory, shareStory, type ShareKind } from "@/lib/share";
import calculator from "./Calculator.module.css";
import styles from "./ShareButton.module.css";

type Props = { kind: ShareKind; arcanum: number; excerpts: Excerpt[] };

type Story = { file: File; url: string };

/** Opção sem trecho. As demais são as posições de `excerpts`. */
const CARD_ONLY = -1;

/** Botão que abre a prévia da imagem, onde se escolhe o texto que vai nela. */
export function ShareButton({ kind, arcanum, excerpts }: Props) {
  const dialog = useRef<HTMLDialogElement>(null);
  const group = useId();
  const [open, setOpen] = useState(false);
  const [chosen, setChosen] = useState(CARD_ONLY);
  /** Última imagem pronta: fica à mostra enquanto a próxima é desenhada. */
  const [previous, setPrevious] = useState(CARD_ONLY);
  const [stories, setStories] = useState<Record<number, Story>>({});
  const [message, setMessage] = useState("");
  const [failed, setFailed] = useState(false);

  const story = stories[chosen];
  const preview = story ?? stories[previous];

  // A imagem fica pronta antes do toque em compartilhar, como o navegador exige.
  useEffect(() => {
    if (!open || story || failed) return;
    let active = true;
    drawStory(kind, arcanum, chosen === CARD_ONLY ? undefined : excerpts[chosen]).then(
      (file) => {
        if (!active) return;
        setStories((all) => ({ ...all, [chosen]: { file, url: URL.createObjectURL(file) } }));
      },
      (error) => {
        if (!active) return;
        console.error(error);
        setFailed(true);
      },
    );
    return () => {
      active = false;
    };
  }, [open, story, failed, kind, arcanum, chosen, excerpts]);

  function choose(option: number) {
    if (story) setPrevious(chosen);
    setChosen(option);
    setFailed(false);
    setMessage("");
  }

  function save({ file }: Story) {
    download(file);
    setMessage("Imagem salva nos seus downloads.");
  }

  async function share(ready: Story) {
    setMessage("");
    if (!(await shareStory(ready.file, kind, arcanum))) save(ready);
  }

  const options = [
    { value: CARD_ONLY, label: "Só a carta" },
    ...excerpts.map(({ label }, value) => ({ value, label })),
  ];
  const shareable = story && canShare(story.file, kind, arcanum);

  return (
    <>
      <button
        type="button"
        className={`${calculator.action} ${calculator.primary}`}
        aria-haspopup="dialog"
        onClick={() => {
          setOpen(true);
          setFailed(false);
          setMessage("");
          dialog.current?.showModal();
        }}
      >
        Compartilhar
      </button>

      <dialog
        ref={dialog}
        className={styles.dialog}
        aria-label="Compartilhar imagem"
        onClose={() => setOpen(false)}
        onClick={(event) => {
          // O fundo escurecido pertence ao próprio dialog; o conteúdo fica dentro dos blocos.
          if (event.target === event.currentTarget) event.currentTarget.close();
        }}
      >
        <div className={calculator.detailsTop}>
          <span>Compartilhar</span>
          <button type="button" onClick={() => dialog.current?.close()}>
            Fechar
            <svg viewBox="0 0 18 18" width="18" height="18" aria-hidden="true">
              <path d="M2 2l14 14M16 2L2 16" stroke="currentColor" strokeWidth="2.5" />
            </svg>
          </button>
        </div>

        <div className={styles.body}>
          <div className={styles.preview} aria-busy={!story && !failed}>
            {preview && (
              <Image
                src={preview.url}
                alt="Prévia da imagem para compartilhar"
                width={1080}
                height={1920}
                unoptimized
              />
            )}
            <p role="status">
              {!story && (failed ? "Não foi possível criar a imagem." : "Preparando…")}
            </p>
          </div>

          <fieldset className={styles.options}>
            <legend>O que vai na imagem</legend>
            {options.map(({ value, label }) => (
              <label key={value}>
                <input
                  type="radio"
                  name={group}
                  checked={chosen === value}
                  onChange={() => choose(value)}
                />
                {label}
              </label>
            ))}
          </fieldset>

          <div className={styles.actions}>
            {failed ? (
              <button type="button" className={calculator.action} onClick={() => setFailed(false)}>
                Tentar de novo
              </button>
            ) : (
              <>
                {shareable && (
                  <button
                    type="button"
                    className={`${calculator.action} ${calculator.primary}`}
                    onClick={() => share(story)}
                  >
                    Compartilhar
                  </button>
                )}
                <button
                  type="button"
                  className={`${calculator.action} ${shareable ? "" : calculator.primary}`}
                  disabled={!story}
                  onClick={() => story && save(story)}
                >
                  Salvar imagem
                </button>
              </>
            )}
            <p role="status">{message}</p>
          </div>
        </div>
      </dialog>
    </>
  );
}
