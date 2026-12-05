function ServiceRow({ title, text, points, image, reverse = false, badge = false }) {
    return (
        <div className="grid items-center gap-10 md:grid-cols-2">
            <div className={reverse ? 'md:order-2' : ''}>
                <h2 className="text-[28px] font-bold text-primary-500 md:text-[40px]">
                    {title}
                </h2>
                <p className="mt-3 max-w-md text-base text-text-500">{text}</p>

                <ul className="mt-6 space-y-3">
                    {points.map((point) => (
                        <li key={point} className="flex items-center gap-3 text-sm text-text-500">
                            <span className="h-2 w-2 rounded-full bg-accent-500" />
                            {point}
                        </li>
                    ))}
                </ul>
            </div>

            <div className="relative rounded-[40px] bg-primary-500/10 p-8">
                <img src={image} alt={title} className="mx-auto w-full max-w-sm rounded-2xl" />
                {badge && (
                    <span className="absolute right-6 top-6 flex h-9 w-9 items-center justify-center rounded-full bg-accent-500 font-bold text-white">
                        ✓
                    </span>
                )}
            </div>
        </div>
    )
}

export default ServiceRow