import { useState } from 'react'
import { FiArrowUpRight, FiMinus, FiPlus } from 'react-icons/fi'
import { Link } from 'react-router-dom'
import faqData from '../../data/FaqData.jsx'

export default function Faq() {
  const [openAnswer, setOpenAnswer] = useState(faqData[0]?.id ?? null)

  return (
    <main className="bg-[#fffdf9]">
      <section className="relative overflow-hidden bg-[#17342d] px-4 py-16 text-center text-white sm:px-6 sm:py-20 lg:py-24">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-20 -top-32 h-72 w-72 rounded-full border border-white/10 sm:h-96 sm:w-96"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-8 -top-20 h-56 w-56 rounded-full border border-[#c6a36a]/25 sm:h-72 sm:w-72"
        />
        <div className="relative mx-auto max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#f4d8a8] sm:text-sm">
            HS Collection · Here to help
          </p>
          <h1 className="mt-4 font-serif text-4xl font-semibold tracking-tight sm:text-5xl lg:text-6xl">
            Frequently asked questions
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-white/75 sm:text-base">
            Find quick answers about shopping with us, orders, delivery, and
            returns. We want every part of your experience to feel simple.
          </p>
        </div>
      </section>

      <section className="px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <div className="mx-auto max-w-3xl">
          <div className="mb-7 flex items-end justify-between gap-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#a47b3d]">
                Good to know
              </p>
              <h2 className="mt-2 font-serif text-2xl font-semibold text-[#17342d] sm:text-3xl">
                Your questions, answered
              </h2>
            </div>
            <span className="hidden text-sm text-slate-500 sm:block">
              {faqData.length} helpful answers
            </span>
          </div>

          <div className="space-y-3">
            {faqData.map(({ id, question, answer }) => {
              const isOpen = id === openAnswer
              const answerId = `faq-answer-${id}`

              return (
                <article
                  key={id}
                  className={`overflow-hidden rounded-xl border bg-white transition ${
                    isOpen
                      ? 'border-[#c6a36a]/70 shadow-md shadow-[#17342d]/5'
                      : 'border-[#e9e3d8] shadow-sm hover:border-[#c6a36a]/50'
                  }`}
                >
                  <h3>
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={answerId}
                      onClick={() => setOpenAnswer(isOpen ? null : id)}
                      className="flex w-full items-center justify-between gap-4 px-5 py-5 text-left sm:px-6"
                    >
                      <span className="font-semibold leading-6 text-[#17342d] sm:text-lg">
                        {question}
                      </span>
                      <span
                        aria-hidden="true"
                        className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition ${
                          isOpen
                            ? 'bg-[#17342d] text-[#f4d8a8]'
                            : 'bg-[#f4efe5] text-[#17342d]'
                        }`}
                      >
                        {isOpen ? <FiMinus size={16} /> : <FiPlus size={16} />}
                      </span>
                    </button>
                  </h3>
                  <div
                    id={answerId}
                    className={`${isOpen ? 'block' : 'hidden'} border-t border-[#f0ebe2] px-5 pb-5 pt-4 text-sm leading-7 text-slate-600 sm:px-6 sm:text-base`}
                  >
                    {answer}
                  </div>
                </article>
              )
            })}
          </div>

          <div className="mt-10 flex flex-col gap-4 rounded-2xl bg-[#f4efe5] p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">
            <div>
              <p className="font-serif text-xl font-semibold text-[#17342d]">
                Still have a question?
              </p>
              <p className="mt-1 text-sm leading-6 text-slate-600">
                Our team would be happy to help you find an answer.
              </p>
            </div>
            <Link
              to="/contact"
              className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-[#17342d] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#23483e] focus:outline-none focus:ring-2 focus:ring-[#17342d] focus:ring-offset-2"
            >
              Contact us <FiArrowUpRight aria-hidden="true" />
            </Link>
          </div>

          <p className="mt-8 text-center text-xs font-medium tracking-[0.16em] text-[#a47b3d]">
            Discover. Feel. Belong.
          </p>
        </div>
      </section>
    </main>
  )
}
