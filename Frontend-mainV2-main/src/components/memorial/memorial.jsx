import React from "react";
import styles from "./memorial-style.module.css";
import memory from "../../../public/memory.jpg";
const MemorialComponent = () => {
  return (
    // <div className={`container ${styles.memorialContainer}`}>
    //   <div className="row justify-content-center">
        <div className={`col-md-6 text-center ${styles.memorialContainer}`} >
          <img
            src={memory}
            alt="Джафар Асимов"
            className={`img-fluid ${styles.memorialImage}`}
          />
          <div className={styles.bl}>
          <h2 className={styles.memorialTitle}>
            Светлая память о Джафаре Асимове
          </h2>
          <p className={styles.memorialText}>
            Джафар Асимов – идейный вдохновитель проекта «Вавилон-Устод»,
            человек, который верил в силу знаний и стремился сделать образование
            доступным для каждого. С 2002 года он работал в «Вавилон-Мобайл» и
            возглавлял департамент автоматизации до января 2025 года. Благодаря
            его энергии, целеустремленности и преданности делу мы смогли
            запустить это приложение, продолжая его начинания. Его труд, идеи и
            стремление к новым вершинам навсегда останутся для нас примером и
            источником вдохновения. <br /><strong>Вечная память. Его дело живет в наших сердцах.</strong>
          </p>
            </div>
        </div>
    //   </div>
    // </div>
  );
};

export default MemorialComponent;
