import React from "react";
import Hadding from "./Hadding";
import UploadBtn from "./UploadBtn";

const UploadSection = () => {
  return (
    <>
      <div className="pb-16">
        <Hadding children={"see the magic. try now"} />
        <div className="text-center mt-16">
          <UploadBtn btntext={'Upload your image'} />
        </div>
      </div>
    </>
  );
};

export default UploadSection;
