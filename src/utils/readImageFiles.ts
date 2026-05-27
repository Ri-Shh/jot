export function readImageFiles(files: FileList | null, callback: (images: string[]) => void) {
  if (!files?.length) return;
  const readers = Array.from(files).slice(0, 4).map(
    (file) =>
      new Promise<string>((resolve) => {
        const reader = new FileReader();
        reader.onload = () => resolve(reader.result as string);
        reader.readAsDataURL(file);
      })
  );
  Promise.all(readers).then(callback);
}
