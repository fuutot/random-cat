"use client";

import { useState } from "react";
import { fetchImage } from "./fetch-image";
import styles from "./page.module.css";

// コンポーネントの引数を定義する
type CatImageProps = {
  url: string;
};

// 画像を表示するコンポーネント
export function CatImage({ url }: CatImageProps) {
  const [imageUrl, setImageUrl] = useState(url);

  const refreshImage = async () => {
    setImageUrl("");
    const newImage = await fetchImage();
    setImageUrl(newImage.url);
  };

  // imageUrlが空文字の場合は画像を表示しない
  return (
    <div className={styles.page}>
      <button onClick={refreshImage} className={styles.button}>
        Refresh
      </button>
      <div className={styles.frame}>
        {imageUrl && <img src={imageUrl} alt="A random cat" className={styles.img} />}
      </div>
    </div>
  );
}