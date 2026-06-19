function ScrollIndicator() {
  return (
    <section className="bg-black text-white py-6">
      <div className="max-w-6xl mx-auto flex items-center justify-center gap-8">

        <div className="w-32 h-[1px] bg-gray-600"></div>

        <span className="uppercase tracking-[4px] text-sm font-semibold">
          Scroll Down
        </span>

        <div className="flex flex-col items-center">
          <div className="w-6 h-10 border border-white rounded-full flex justify-center">
            <div className="w-1 h-2 bg-white rounded-full mt-2 animate-bounce"></div>
          </div>
        </div>

        <span className="uppercase tracking-[4px] text-sm font-semibold">
          To See Projects
        </span>

        <div className="w-32 h-[1px] bg-gray-600"></div>

      </div>
    </section>
  );
}

export default ScrollIndicator;