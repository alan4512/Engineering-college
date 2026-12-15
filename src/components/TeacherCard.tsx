import type { Teacher } from '../data/teachers'
import type { LText, Localized } from '../i18n/localize'
import { useMessages } from '../i18n/messages'
import { assetUrl } from '../utils/assetUrl'
import Heading, { type HeadingLevel } from './Heading'
import Text from './Text'

type TeacherCardProps = {
  teacher: Localized<Teacher>
  headingLevel?: HeadingLevel
}

function Detail({ label, value }: { label: string; value: LText }) {
  return (
    <div>
      <dt>{label}</dt>
      <dd className={value.placeholder ? 'teacher-value placeholder' : 'teacher-value'}>
        <Text value={value} />
      </dd>
    </div>
  )
}

export default function TeacherCard({ teacher, headingLevel = 2 }: TeacherCardProps) {
  const messages = useMessages()

  return (
    <li className="teacher-card">
      <img
        className="teacher-photo"
        src={assetUrl(teacher.photo)}
        alt={teacher.photoAlt.text}
        lang={teacher.photoAlt.lang}
        width={480}
        height={480}
        loading="lazy"
        decoding="async"
      />
      <div className="teacher-body">
        <Heading level={headingLevel} className="teacher-name">
          <Text value={teacher.name} />
        </Heading>
        <dl className="teacher-details">
          <Detail label={messages.teachers.position} value={teacher.position} />
          <Detail label={messages.teachers.subject} value={teacher.subject} />
          <Detail label={messages.teachers.bio} value={teacher.bio} />
        </dl>
      </div>
    </li>
  )
}
