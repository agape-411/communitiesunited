
'use client'

import { useCallback, useEffect, useRef, useState } from 'react'

type ApprovedAnswer = {
  question: string
  keywords: string
  answer: string
  page: string
  linkText: string
}

type Message = {
  id: number
  type: 'user' | 'assistant'
  question?: string
  answer?: string
  link?: string
  linkText?: string
  options?: number[]
}

const CONTACT = 'contact@rockymountonourterms.com'

const approvedAnswers: ApprovedAnswer[] = [
  {
    question: 'Is this a done deal?',
    keywords: 'done deal approved approval decided final already happening status vote voted passed',
    answer: 'No. Nothing has been approved. The rezoning still needs public hearings and a City Council vote, and the power plant needs state air permits.',
    page: 'decision',
    linkText: 'How it’s decided',
  },
  {
    question: 'What is being proposed?',
    keywords: 'what proposed project campus data center build built about describe technology',
    answer: 'A data center campus on City-owned land, powered by its own natural gas plant on the site. The data center would start at 500 megawatts.',
    page: 'campus',
    linkText: 'About the campus',
  },
  {
    question: 'Will it use our water?',
    keywords: 'water drinking potable river well wells cooling tar drought reclaimed use',
    answer: 'Not for cooling or making power. KDC has agreed in writing and in principle to use no drinking water and no non-potable water for either. Any other use, such as restrooms or fire safety, must be disclosed and metered.',
    page: 'protections',
    linkText: 'See the protections',
  },
  {
    question: 'Will this raise my electric bill?',
    keywords: 'electric electricity bill bills rate rates utility utilities power cost higher raise increase grid',
    answer: 'The campus would make its own power and wouldn’t draw from the City’s electric system. KDC has agreed in writing and in principle to pass none of the project’s costs to City electric customers.',
    page: 'protections',
    linkText: 'See the protections',
  },
  {
    question: 'What about air pollution?',
    keywords: 'air pollution emissions emission gas turbine turbines smoke clean burn carbon climate environment environmental plant',
    answer: 'The power plant burns natural gas, so it would release air pollution, including nitrogen oxides, and carbon dioxide. It can’t operate without state air permits. KDC has agreed in writing and in principle to independent air monitoring with public results.',
    page: 'tradeoffs',
    linkText: 'See the tradeoffs',
  },
  {
    question: 'What will it look like?',
    keywords: 'look looks like design designed building buildings appearance ugly view views see lights lighting light buffer buffers trees screen screening height tall drawings rendering renderings plan',
    answer: 'The final design waits on an operator, the company that would run the data centers. A concept based on KDC’s preliminary layout shows eight data center buildings around a central power plant, on about 170 acres of a site of about 1,100. KDC has agreed to sound limits at the property line and no water for cooling. We’re asking that most of the remaining land stay wooded, and for a concept site plan before the hearing.',
    page: 'design',
    linkText: 'See the concept design',
  },
  {
    question: 'How loud will it be?',
    keywords: 'noise noisy loud sound hum decibel decibels quiet hear night sleep',
    answer: 'Turbines and cooling equipment run day and night. KDC has agreed in writing and in principle to sound limits at the property line, with independent monitoring. We don’t have a published decibel figure yet. We’ll post it when it’s public.',
    page: 'protections',
    linkText: 'See the protections',
  },
  {
    question: 'How many jobs will it create?',
    keywords: 'job jobs work employment many permanent construction create hiring hire local',
    answer: 'KDC estimates 500 to 1,000 jobs during construction. Data centers need far more people to build than to run, and we don’t have a confirmed number of permanent jobs yet. KDC has agreed in writing and in principle to local hiring and paid training. Our goal is 100 to 200 local people hired as paid apprentices or entry-level workers.',
    page: 'training',
    linkText: 'See the training goals',
  },
  {
    question: 'How do I get a job or training?',
    keywords: 'apply application train training trades apprentice apprenticeship get job career careers hired contractor contractors business fair fairs resume',
    answer: 'KDC or its general contractor plans to host job and business fairs for local workers and contractors. Our goal is to train 300 to 500 local students and job seekers through public schools, community colleges and OIC, and we’re asking for a public list of local vendors. Sign up and we’ll email you when dates are set. Signing up doesn’t guarantee a job or training.',
    page: 'training',
    linkText: 'See the training goals',
  },
  {
    question: 'How much money would the City get?',
    keywords: 'money revenue pay payment million millions dollars much city get paid fund funds',
    answer: 'KDC has agreed to pay a minimum of $87.5 million a year for 20 years, covering all City and County property taxes. It has also agreed to $50 million for wastewater treatment plant improvements, $50 million when construction starts, and $50 million a year after that. None of it is binding until the final agreements are signed.',
    page: 'benefits',
    linkText: 'See the benefits',
  },
  {
    question: 'Does the developer get a tax break?',
    keywords: 'tax taxes break breaks abatement incentive incentives subsidy county exemption',
    answer: 'No. KDC has agreed to pay a minimum of $87.5 million a year for 20 years, covering all City and County property taxes. North Carolina has a statewide sales tax exemption for qualifying data centers. That’s a state program, separate from this agreement.',
    page: 'different',
    linkText: 'How it’s different',
  },
  {
    question: 'What does it mean for schools?',
    keywords: 'school schools students teachers education children kids',
    answer: 'Public schools get their local funding mainly through the county. County property taxes are part of the $87.5 million yearly minimum KDC has agreed to. How the county spends its share is the county’s decision.',
    page: 'benefits',
    linkText: 'See the benefits',
  },
  {
    question: 'Where would it go?',
    keywords: 'where location located site address near land map place neighborhood',
    answer: 'On City-owned land within the City’s zoning jurisdiction. The rezoning application shows the exact site, and we’ll link it on our Sources page.',
    page: 'sources',
    linkText: 'Sources',
  },
  {
    question: 'Is the City selling the land?',
    keywords: 'sell selling sold land lease leased own owned owner ownership',
    answer: 'No. The developer would lease it, and the City would keep ownership.',
    page: 'campus',
    linkText: 'About the campus',
  },
  {
    question: 'Who filed the application?',
    keywords: 'who authorize authorization authorized city filing filed file application applicant conflict interest rezone rezoning itself',
    answer: 'KDC filed it, with the City’s written authorization as landowner. Under state law, a conditional zoning district has to be requested by the property’s owner. City Council decides only after public hearings.',
    page: 'decision',
    linkText: 'How it’s decided',
  },
  {
    question: 'When are the hearings?',
    keywords: 'when date dates hearing hearings meeting meetings schedule time planning board council session open house',
    answer: 'Dates haven’t been announced yet. There will be a Planning Board hearing and a City Council hearing before the vote. Sign up and we’ll email you when they’re set.',
    page: 'signup',
    linkText: 'Sign up for updates',
  },
  {
    question: 'How do I speak at a hearing?',
    keywords: 'speak speaking comment testify hearing say voice heard talk sign microphone',
    answer: 'You can speak at the Planning Board hearing and the City Council hearing. Plan for about three minutes, and check the City’s hearing notice for how to sign up.',
    page: 'speak',
    linkText: 'How to speak at a hearing',
  },
  {
    question: 'How do I contact my council member?',
    keywords: 'contact council member councilman councilwoman mayor ward representative elected email',
    answer: 'Our list has the Mayor and all seven ward members, with a link to the City’s contact page. There’s also a short email you can edit and send.',
    page: 'council',
    linkText: 'Contact your council member',
  },
  {
    question: 'Who is the developer?',
    keywords: 'who developer kdc company behind building owner operator tenant',
    answer: 'KDC. It would lease the land from the City and build the campus.',
    page: 'campus',
    linkText: 'About the campus',
  },
  {
    question: 'Who runs and pays for this campaign?',
    keywords: 'who runs pays funds funded funding campaign garvey labs cgp carolinas gateway partnership website behind paid terry',
    answer: 'Garvey Labs runs it. Carolinas Gateway Partnership initiated it and funds it. The developer does not fund it. The Partnership’s work includes bringing projects like this one to the region.',
    page: 'about',
    linkText: 'Who we are',
  },
  {
    question: 'Are you for or against the project?',
    keywords: 'for against support oppose opposed biased side position stance',
    answer: 'We support it because KDC has agreed to all six standards in writing and in principle. If the formal applications or final agreements drop or weaken any of them, we’ll say so publicly and withdraw our support.',
    page: 'terms',
    linkText: 'See the six terms',
  },
  {
    question: 'What are the six standards?',
    keywords: 'six standards standard terms scorecard score grid positive framework yes',
    answer: 'Developer pays, electric system protected, local jobs, air and noise limits monitored, community voice, and water protected.',
    page: 'terms',
    linkText: 'See the six terms',
  },
  {
    question: 'Are the promises binding?',
    keywords: 'binding promise promises enforce enforced enforceable guarantee guaranteed writing agreement trust break broken commitments signed',
    answer: 'Not yet. KDC has agreed in writing and in principle. The commitments become binding in the final zoning conditions, lease and development agreement. If one is missing or weakened, we’ll change its score.',
    page: 'terms',
    linkText: 'See the six terms',
  },
  {
    question: 'What happens to my information?',
    keywords: 'privacy information data personal details sell share unsubscribe delete name email',
    answer: 'We never sell it and never give it to the developer. Our Privacy page explains what we collect and who can see it.',
    page: 'privacy',
    linkText: 'Privacy',
  },
]

const stopWords = new Set(
  'a an and are be been being can could did do does for from had has have how i if in is it its just me my of on or our shall should so some than that the their them then there these they this to up us was we were what when where which who why will with would you your tell please going know want any whats wheres hows whos whens im ill theyre dont doesnt isnt wont cant'.split(' '),
)

function stem(word: string) {
  return word.length > 4
    ? word.replace(/(ings|ing|ed|es|s)$/, '')
    : word.replace(/s$/, '')
}

function tokenize(value: string, keepStopWords = false) {
  return (
    value
      .toLowerCase()
      .replace(/[’']/g, '')
      .match(/[a-z0-9]+/g) || []
  )
    .filter((word) => keepStopWords || !stopWords.has(word))
    .map(stem)
}

const indexedAnswers = approvedAnswers.map((answer) => ({
  keywords: new Set(tokenize(answer.keywords, true)),
  question: new Set(tokenize(answer.question, true)),
}))

const documentFrequency: Record<string, number> = {}

indexedAnswers.forEach((item) => {
  item.keywords.forEach((word) => {
    documentFrequency[word] = (documentFrequency[word] || 0) + 1
  })
})

const personRequiredPattern =
  /\b(propert(y|ies)|home|house)s?\s+(value|price)|\bhealth|cancer|asthma|\bsick|lawsuit|\bsue\b|lawyer|moratorium|explo|\bfires?\b|\bflood/i

function findAnswers(query: string) {
  if (personRequiredPattern.test(query)) return []

  const words = tokenize(query)
  const allWords = tokenize(query, true)

  if (!words.length) return []

  return indexedAnswers
    .map((item, index) => {
      let score = 0
      let hits = 0

      words.forEach((word) => {
        if (item.keywords.has(word)) {
          score += 1 + 2 / documentFrequency[word]
          hits++
        } else if (item.question.has(word)) {
          score += 1
          hits++
        }
      })

      if (hits) {
        allWords.forEach((word) => {
          if (stopWords.has(word) && item.keywords.has(word)) {
            score += 0.6
          }
        })
      }

      return { index, score, coverage: hits / words.length }
    })
    .filter((item) => item.score >= 1.2 && item.coverage >= 0.34)
    .sort((a, b) => b.score - a.score)
}

export default function AskQuestion() {
  const [isOpen, setIsOpen] = useState(false)
  const [messages, setMessages] = useState<Message[]>([])
  const [input, setInput] = useState('')
  const [lastQuestion, setLastQuestion] = useState('')
  const [showQuestionForm, setShowQuestionForm] = useState(false)
  const [questionText, setQuestionText] = useState('')
  const [email, setEmail] = useState('')
  const [zip, setZip] = useState('')
  const [error, setError] = useState('')
  const [started, setStarted] = useState(false)

  const openerRef = useRef<HTMLElement | null>(null)
  const inputRef = useRef<HTMLInputElement>(null)
  const logRef = useRef<HTMLDivElement>(null)

  const addMessage = useCallback((message: Omit<Message, 'id'>) => {
    setMessages((current) => [
      ...current,
      { ...message, id: Date.now() + Math.random() },
    ])
  }, [])

  const startConversation = useCallback(() => {
    if (started) return

    setStarted(true)

    addMessage({
      type: 'assistant',
      answer:
        'What would you like to know about the campus, the six terms or the hearings?',
    })

    addMessage({
      type: 'assistant',
      options: [2, 3, 6, 14],
    })
  }, [started, addMessage])

  const open = useCallback(
    (opener?: HTMLElement) => {
      if (opener) openerRef.current = opener
      startConversation()
      setIsOpen(true)
    },
    [startConversation],
  )

  const close = useCallback(() => {
    setIsOpen(false)
    openerRef.current?.focus()
  }, [])

  useEffect(() => {
    const handleOpen = (event: Event) => {
      const target = event.target as HTMLElement | null
      const trigger = target?.closest('[data-ask-open]') as HTMLElement | null

      if (!trigger) return

      event.preventDefault()

      trigger.setAttribute('aria-haspopup', 'dialog')
      trigger.setAttribute('aria-controls', 'ask')

      const mobileNav = document.getElementById('mnav')
      const menuButton = document.getElementById('menu-btn')

      mobileNav?.classList.remove('open')
      menuButton?.setAttribute('aria-expanded', 'false')

      open(trigger)
    }

    document.addEventListener('click', handleOpen)

    return () => {
      document.removeEventListener('click', handleOpen)
    }
  }, [open])

  useEffect(() => {
    if (!isOpen) return

    inputRef.current?.focus()

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') close()
    }

    document.addEventListener('keydown', handleKeyDown)

    return () => {
      document.removeEventListener('keydown', handleKeyDown)
    }
  }, [isOpen, close])

  useEffect(() => {
    if (isOpen && logRef.current) {
      logRef.current.scrollTop = logRef.current.scrollHeight
    }
  }, [messages, isOpen])

  const answerQuestion = (index: number) => {
    const item = approvedAnswers[index]

    setLastQuestion(item.question)
    setQuestionText(item.question)
    setShowQuestionForm(false)
    setError('')

    addMessage({
      type: 'user',
      answer: item.question,
    })

    addMessage({
      type: 'assistant',
      question: item.question,
      answer: item.answer,
      link: item.page,
      linkText: item.linkText,
    })

    addMessage({
      type: 'assistant',
      options: [],
    })
  }

  const ask = (value: string) => {
    const query = value.trim()
    if (!query) return

    setLastQuestion(query)
    setQuestionText(query)
    setShowQuestionForm(false)
    setError('')

    addMessage({
      type: 'user',
      answer: query,
    })

    const matches = findAnswers(query)

    if (!matches.length) {
      addMessage({
        type: 'assistant',
        answer:
          'We don’t have a published answer to that yet. Send it to us and a person will read it.',
      })
      setShowQuestionForm(true)
      return
    }

    const best = matches[0]
    const item = approvedAnswers[best.index]

    addMessage({
      type: 'assistant',
      question: item.question,
      answer: item.answer,
      link: item.page,
      linkText: item.linkText,
    })

    const related = matches
      .slice(1)
      .filter((match) => match.score > best.score * 0.6)
      .slice(0, 2)
      .map((match) => match.index)

    addMessage({
      type: 'assistant',
      options: related,
    })
  }

  const submitQuestion = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    const cleanQuestion = questionText.trim()
    const cleanEmail = email.trim()
    const cleanZip = zip.trim()

    if (!cleanQuestion) {
      setError('Please type your question.')
      return
    }

    if (cleanEmail && !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(cleanEmail)) {
      setError('Please check your email address.')
      return
    }

    const body =
      cleanQuestion + (cleanZip ? `\n\nZIP code: ${cleanZip}` : '')

    const mailto =
      `mailto:${CONTACT}` +
      `?subject=${encodeURIComponent('Question about the campus')}` +
      `&body=${encodeURIComponent(body)}`

    window.location.href = mailto

    setShowQuestionForm(false)

    addMessage({
      type: 'assistant',
      answer:
        'Your question isn’t sent yet. Your email app should open with the question filled in. Please send the email to complete your submission.',
    })
  }

  const submitInput = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    const value = input.trim()
    if (!value) return

    setInput('')
    ask(value)
  }

  return (
    <>
      {isOpen && (
        <section
          id='ask'
          role='dialog'
          aria-modal='true'
          aria-labelledby='ask-title'
          className='fixed bottom-[max(20px,env(safe-area-inset-bottom,0px))] right-[max(20px,env(safe-area-inset-right,0px))] z-[100] flex h-[min(620px,calc(100dvh-40px))] w-[400px] max-w-[calc(100vw-24px)] flex-col overflow-hidden rounded-lg border border-forest bg-white shadow-[0_10px_40px_rgba(15,36,27,0.35)] max-[480px]:bottom-0 max-[480px]:right-0 max-[480px]:h-[min(88dvh,720px)] max-[480px]:w-full max-[480px]:max-w-none max-[480px]:rounded-t-xl max-[480px]:rounded-b-none max-[480px]:pb-[env(safe-area-inset-bottom,0px)]'
        >
          <div className='flex items-start justify-between gap-2.5 bg-forest py-[14px] pl-5 pr-2.5 text-parchment'>
            <div>
              <h2
                id='ask-title'
                className='font-display text-[20px] font-extrabold'
              >
                Ask a question
              </h2>
              <p className='mt-[2px] text-[14px] leading-[1.4] text-on-forest-2'>
                Automatic answers written by the campaign. If we don’t have one,
                send us your question.
              </p>
            </div>

            <button
              type='button'
              onClick={close}
              aria-label='Close'
              className='grid h-11 w-11 shrink-0 place-items-center text-parchment hover:text-gold'
            >
              <svg
                width='18'
                height='18'
                viewBox='0 0 18 18'
                fill='none'
                aria-hidden='true'
              >
                <path
                  d='M3 3L15 15M15 3L3 15'
                  stroke='currentColor'
                  strokeWidth='2.4'
                  strokeLinecap='round'
                />
              </svg>
            </button>
          </div>

          <div
            ref={logRef}
            className='flex flex-1 flex-col gap-3 overflow-y-auto overscroll-contain p-[18px]'
            role='log'
            aria-live='polite'
            tabIndex={0}
          >
            {messages.map((message) => (
              <div key={message.id}>
                {message.type === 'user' && (
                  <div className='ml-auto max-w-[92%] rounded-lg bg-forest px-3.5 py-3 text-[16px] leading-relaxed text-parchment'>
                    {message.answer}
                  </div>
                )}

                {message.type === 'assistant' && message.answer && (
                  <div className='max-w-[92%] rounded-lg bg-parchment px-3.5 py-3 text-[16px] leading-relaxed text-ink-2'>
                    {message.question && (
                      <strong className='mb-1 block text-forest'>
                        {message.question}
                      </strong>
                    )}

                    {message.answer}

                    {message.link && (
                      <a
                        href={`#${message.link}`}
                        onClick={close}
                        className='mt-2 block font-bold text-forest underline underline-offset-4'
                      >
                        {message.linkText}
                      </a>
                    )}
                  </div>
                )}

                {message.options && (
                  <div className='mt-2 flex flex-wrap gap-2'>
                    {message.options.map((index) => (
                      <button
                        key={index}
                        type='button'
                        onClick={() => answerQuestion(index)}
                        className='min-h-11 rounded-md border-[1.5px] border-forest bg-white px-3.5 py-2 text-left text-[15px] font-bold leading-[1.3] text-forest hover:bg-sand'
                      >
                        {approvedAnswers[index].question}
                      </button>
                    ))}

                    <button
                      type='button'
                      onClick={() => {
                        setShowQuestionForm(true)
                        setQuestionText(lastQuestion)
                        setError('')
                      }}
                      className='min-h-11 rounded-md border-[1.5px] border-forest bg-white px-3.5 py-2 text-left text-[15px] font-bold leading-[1.3] text-forest hover:bg-sand'
                    >
                      That didn’t answer it
                    </button>
                  </div>
                )}
              </div>
            ))}

            {showQuestionForm && (
              <form
                onSubmit={submitQuestion}
                className='flex flex-col gap-2.5 rounded-lg border border-rule p-3.5 text-[15px]'
              >
                <label className='flex flex-col gap-[5px] font-bold text-forest'>
                  Your question
                  <textarea
                    rows={3}
                    maxLength={1000}
                    value={questionText}
                    onChange={(event) => setQuestionText(event.target.value)}
                    className='w-full resize-y rounded border border-field-line p-3 font-normal text-[16px] text-ink'
                  />
                </label>

                <label className='flex flex-col gap-[5px] font-bold text-forest'>
                  Email, if you’d like a reply (optional)
                  <input
                    type='email'
                    autoComplete='email'
                    value={email}
                    onChange={(event) => setEmail(event.target.value)}
                    className='h-11 w-full rounded border border-field-line px-3 font-normal text-[16px] text-ink'
                  />
                </label>

                <label className='flex flex-col gap-[5px] font-bold text-forest'>
                  ZIP code (optional)
                  <input
                    type='text'
                    inputMode='numeric'
                    maxLength={5}
                    value={zip}
                    onChange={(event) => setZip(event.target.value)}
                    className='h-11 w-full rounded border border-field-line px-3 font-normal text-[16px] text-ink'
                  />
                </label>

                {error && (
                  <p role='alert' className='font-bold text-[#8A2E1A]'>
                    {error}
                  </p>
                )}

                <button
                  type='submit'
                  className='inline-flex min-h-12 items-center justify-center rounded bg-forest px-[18px] text-[16px] font-bold text-parchment hover:bg-forest-deep'
                >
                  Send my question
                </button>

                <p className='text-[14px] leading-relaxed text-ink-3'>
                  We never give your details to the developer. We may publish
                  common questions, without names.
                </p>
              </form>
            )}
          </div>

          <form
            onSubmit={submitInput}
            className='flex gap-2 border-t border-rule p-3'
          >
            <label htmlFor='ask-q' className='sr-only'>
              Your question
            </label>

            <input
              ref={inputRef}
              id='ask-q'
              type='text'
              maxLength={300}
              autoComplete='off'
              placeholder='Type your question'
              value={input}
              onChange={(event) => setInput(event.target.value)}
              className='h-12 min-w-0 flex-1 rounded border-[1.5px] border-field-line bg-white px-3 text-[16px] text-ink outline-none focus:border-forest'
            />

            <button
              type='submit'
              className='min-h-12 rounded bg-forest px-[18px] text-[16px] font-bold text-parchment hover:bg-forest-deep'
            >
              Ask
            </button>
          </form>
        </section>
      )}
    </>
  )
}
