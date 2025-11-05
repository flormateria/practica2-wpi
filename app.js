const $list   = document.getElementById('users');
const $status = document.getElementById('status');

let state = [];

async function fetchUsers(){
  try{
    $status.textContent = 'Cargando';
    const res = await fetch('https://fakestoreapi.com/users');
    if(!res.ok) throw new Error('HTTP '+res.status);
    const data = await res.json();
    state = data;
    render(state);
    $status.textContent = `Total: ${state.length} usuarios`;
  }catch(err){
    console.error(err);
    $status.textContent = 'Error';
    $list.innerHTML = '';
  }
}

function render(users){
  $list.innerHTML = users.map(u => `
    <li class="item" data-id="${u.id}">
      <div>
        <p class="user-title">${u.name?.firstname ?? ''} ${u.name?.lastname ?? ''}</p>
        <p class="user-sub">👤 ${u.username} · ✉️ ${u.email}</p>
      </div>
      <button class="btn btn-danger" data-action="delete">Delete</button>
    </li>
  `).join('');
}

$list.addEventListener('click', async (ev)=>{
  const btn = ev.target.closest('button[data-action="delete"]');
  if(!btn) return;

  const item = btn.closest('.item');
  const id = item?.dataset?.id;
  if(!id) return;

  const ok = confirm('¿Eliminar este usuario?');
  if(!ok) return;

  btn.disabled = true;

  try{
    const res = await fetch(`https://fakestoreapi.com/users/${id}`, { method:'DELETE' });
    if(!res.ok) throw new Error('HTTP '+res.status);

    state = state.filter(u => String(u.id) !== String(id));
    render(state);
    $status.textContent = `Total: ${state.length} usuarios`;
  }catch(err){
    console.error(err);
    alert('No se pudo eliminar. Intentá de nuevo.');
    btn.disabled = false;
  }
});

fetchUsers();
