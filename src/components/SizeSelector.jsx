/**
 * Square, hairline-bordered size selector built on native radio inputs
 * (keyboard arrows + form semantics for free).
 */
export default function SizeSelector({ sizes, soldOut = [], value, onChange, error, name = 'size' }) {
  return (
    <fieldset aria-describedby={error ? 'size-error' : undefined}>
      <legend className="label mb-3 flex w-full justify-between">
        <span>Size{value ? <span className="text-stone"> — {value}</span> : null}</span>
      </legend>
      <div className="flex flex-wrap gap-2">
        {sizes.map((size) => {
          const unavailable = soldOut.includes(size)
          const id = `${name}-${size}`
          return (
            <div key={size} className="relative">
              <input
                type="radio"
                id={id}
                name={name}
                value={size}
                checked={value === size}
                disabled={unavailable}
                onChange={() => onChange(size)}
                className="peer sr-only"
              />
              <label
                htmlFor={id}
                title={unavailable ? `${size} — sold out` : size}
                className={`label relative flex h-12 min-w-12 items-center justify-center border px-3 tabular-nums transition-colors duration-300
                  peer-focus-visible:outline peer-focus-visible:outline-1 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-ink
                  ${
                    unavailable
                      ? 'cursor-not-allowed border-hair text-stone/60'
                      : value === size
                        ? 'cursor-pointer border-ink bg-ink text-bone'
                        : 'cursor-pointer border-hair hover:border-ink'
                  }`}
              >
                {size}
                {unavailable && (
                  <>
                    {/* diagonal strike */}
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0"
                      style={{
                        background:
                          'linear-gradient(to top right, transparent calc(50% - 0.5px), var(--color-hair) calc(50% - 0.5px), var(--color-hair) calc(50% + 0.5px), transparent calc(50% + 0.5px))',
                      }}
                    />
                    <span className="sr-only"> (sold out)</span>
                  </>
                )}
              </label>
            </div>
          )
        })}
      </div>
      {error && (
        <p id="size-error" role="alert" className="label mt-3 text-ink">
          — {error}
        </p>
      )}
    </fieldset>
  )
}
