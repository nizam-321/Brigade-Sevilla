import { ReactNode } from "react";
import { FaTimes } from "react-icons/fa";

type Props = {
  buttonText: string;
  buttonIcon?: ReactNode;
  onClose: () => void;
};

export default function Modal({
  buttonText,
  buttonIcon,
  onClose,
}: Props) {
  return (
    <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50">
      <div className="relative bg-[#006CB6] border-[3px] border-[#FFC10E] rounded-[5px] w-[520px] max-w-[90%] p-6">

        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute right-3 top-3 text-white"
        >
          <FaTimes />
        </button>

        {/* Divider Text */}
        <div className="flex items-center justify-center  mb-2">
          <span className="flex-grow  border-t border-white"></span>
          <span className="px-4 text-white font-roboto font-bold text-lg">
            Brigade Sevilla
          </span>
          <span className="flex-grow border-t border-white"></span>
        </div>

        {/* Heading */}
        <h2 className="text-white text-center font-roboto text-[32px] font-bold">
          Download Project Brochure
        </h2>

        <p className="text-white text-center font-roboto text-[16px] mt-2 mb-6">
          Please share your details below to download brochure
        </p>

        {/* Form */}
        <form className="space-y-5 flex flex-col items-center">
          <input
            type="text"
            placeholder="Name"
            required
            className="w-[360px] bg-white border-2 border-black rounded-[5px] px-4 py-3"
          />

          <input
            type="number"
            placeholder="Contact Number"
            required
            className="w-[360px] bg-white border-2 border-black rounded-[5px] px-4 py-3"
          />

          <button
            type="submit"
            className="w-[240px] text-[17px] bg-[#FFD800] text-black font-bold rounded-[35px] py-3  flex justify-center items-center gap-2"
          >
            {buttonIcon}
            {buttonText}
          </button>
        </form>
      </div>
    </div>
  );
}