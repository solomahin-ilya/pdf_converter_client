'use client';

import React, { useCallback, useState } from 'react';
import { useDropzone } from 'react-dropzone';
import { post } from '@/utils';

export default function UploadPage() {
  const [files, setFiles] = useState<File[]>([]);
  const [convertRes, setConvertRes] = useState();

  const onDrop = useCallback((acceptedFiles: File[]) => {
    setFiles((files) => [...files, ...acceptedFiles]);
  }, []);

  const onRemove = useCallback(
    (index: number) => (event) => {
      event.stopPropagation();
      setFiles((files) => files.filter((_, ind) => index !== ind));
    },
    [],
  );

  const onConvert = async () => {
    const formData = new FormData();
    files.forEach((file) => {
      formData.append('files', file);
    });
    const data = await post('/convert', formData);
    console.log({ data });
    const blob = await data.blob();
    console.log({ blob });

    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'converted';
    document.body.appendChild(a);
    a.click();
    a.remove();
    window.URL.revokeObjectURL(url);

    // const
  };

  const { getRootProps, getInputProps, isDragActive } = useDropzone({ onDrop });

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col items-center justify-center px-4 gap-3">
      <h1 className="text-3xl font-bold mb-6 text-gray-800">
        Конвертация файлов
      </h1>
      <div
        {...getRootProps()}
        className={`relative w-full min-h-40 max-w-xl border-4 border-dashed rounded-xl cursor-pointer transition-colors duration-300 ${
          isDragActive
            ? 'border-blue-500 bg-blue-50'
            : 'border-gray-300 bg-white'
        }`}
      >
        <input {...getInputProps()} />
        <p className="text-center text-gray-500 py-5">
          {isDragActive
            ? 'Отпустите файлы для загрузки'
            : 'Перетащите файлы сюда или кликните для выбора'}
        </p>
        {files.length > 0 && (
          <ul className="flex flex-col gap-2 w-full h-full p-5 text-gray-600">
            {files.map((file, i) => (
              <li
                key={i}
                className="flex flex-col h-20 rounded-md shadow-md p-1 overflow-hidden bg-white"
              >
                <button className="self-end" onClick={onRemove(i)}>
                  X
                </button>
                <span>{file.name}</span>
              </li>
            ))}
          </ul>
        )}
      </div>
      <button
        onClick={onConvert}
        className="text-white bg-blue-800 px-3 py-2 rounded-md"
      >
        Конвертировать
      </button>
    </div>
  );
}
