export function Arrow({ down = false }: { down?: boolean }) {
  return <svg aria-hidden="true" width="13" height="13" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">{down ? <path d="M10 3v13m-5-5 5 5 5-5"/> : <path d="M5 15 15 5m-8 0h8v8"/>}</svg>;
}
