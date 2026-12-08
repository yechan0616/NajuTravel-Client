import { getStampCategories } from 'features/stamp-categories/api'
import { StampTable, stampMessages } from 'features/stamps'
import { getStamps } from 'features/stamps/api'
import { messages } from 'shared/lib/messages'
import { pageParam, withParams } from 'shared/lib/search-params'
import { ButtonLink } from 'shared/ui/Button/button.index'
import { Filter, FilterLabel, FilterSelect } from 'shared/ui/Filter/filter.index'
import { PageHeader } from 'shared/ui/PageHeader/page-header.index'
import { Pagination } from 'shared/ui/Pagination/pagination.index'

type Props = { searchParams: Promise<{ categoryId?: string; page?: string }> }

export default async function StampsPage({ searchParams }: Props) {
  const { categoryId, page } = await searchParams
  const categories = await getStampCategories()
  const selected = categories.some((category) => category.id === categoryId)
    ? categoryId
    : undefined
  const stamps = await getStamps({ categoryId: selected, page: pageParam(page) })

  return (
    <>
      <PageHeader
        title={stampMessages.title}
        description={stampMessages.description}
        actions={
          categories.length > 0 && (
            <ButtonLink
              variant='primary'
              href={withParams('/stamps/new', { categoryId: selected })}
            >
              {messages.action.create}
            </ButtonLink>
          )
        }
      />
      <Filter>
        <FilterLabel>
          {stampMessages.category}
          <FilterSelect name='categoryId' defaultValue={selected ?? ''}>
            <option value=''>{stampMessages.allCategories}</option>
            {categories.map((category) => (
              <option key={category.id} value={category.id}>
                {category.title}
              </option>
            ))}
          </FilterSelect>
        </FilterLabel>
      </Filter>
      <StampTable stamps={stamps.items} categoryId={selected} />
      <Pagination
        page={stamps.page}
        totalPages={stamps.totalPages}
        href={(target) => withParams('/stamps', { categoryId: selected, page: target })}
      />
    </>
  )
}
