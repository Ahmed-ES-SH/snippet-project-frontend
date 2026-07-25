export const codeSnippets = [
  `import { Injectable } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';

@Injectable()
export class JwtAuthGuard extends AuthGuard('jwt') {
  async canActivate(context: ExecutionContext) {
    const activate = await super.canActivate(context);
    const request = context.switchToHttp().getRequest();

    return activate;
  }
}`,
  `@router.post("/snippets", response_model=SnippetResponse)
async def create_snippet(
    payload: CreateSnippet,
    db: AsyncSession = Depends(get_db),
    user: User = Depends(get_current_user)
):
    snippet = Snippet(**payload.dict(), owner_id=user.id)
    db.add(snippet)
    await db.commit()
    return snippet`,
  `export function useDebounce<T>(
  value:T,
  delay:number
):T{
  const [debounced,setDebounced]=useState(value);

  useEffect(()=>{
      const timer=setTimeout(()=>{
          setDebounced(value);
      },delay);

      return()=>clearTimeout(timer);
  },[value,delay]);

  return debounced;
}`,
];
