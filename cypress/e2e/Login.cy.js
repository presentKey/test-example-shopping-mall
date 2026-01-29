beforeEach(() => {
  cy.visit('/login');
  // get API -> Cypress에서 지정한 별칭으로 선언한 요소에 접근 가능
  // cy.findByLabelText('로그인').as('loginBtn');
});

it('이메일을 입력하지 않고 로그인 버튼을 클릭할 경우 "이메일을 입력하세요" 경고 메세지가 노출된다', () => {
  cy.findByLabelText('로그인').click();
  // === cy.get('@loginBtn').click();

  cy.findByText('이메일을 입력하세요').should('exist');
});

it('비밀번호를 입력하지 않고 로그인 버튼을 클릭할 경우 "비밀번호를 입력하세요" 경고 메세지가 노출된다', () => {
  cy.findByLabelText('로그인').click();
  cy.findByText('비밀번호를 입력하세요').should('exist');
});

it('잘못된 양식의 이메일을 입력한 뒤 로그인 버튼을 클릭할 경우 "이메일 양식이 올바르지 않습니다" 경고 메세지가 노출된다', () => {
  cy.findByLabelText('이메일').type('wrongemail#mail.com');
  cy.findByLabelText('로그인').click();

  cy.findByText('이메일 양식이 올바르지 않습니다').should('exist');
});

it('회원 가입 클릭 시 회원 가입 페이지로 이동한다', () => {
  // 통합 테스트처럼 라우터 라이브러리를 모킹하는 작업이 없음
  cy.findByText('회원가입').click();

  cy.url().should('eq', `${Cypress.env('baseUrl')}/register`);
});

it('성공적으로 로그인 되었을 경우 메인 홈 페이지로 이동하며, 사용자 이름 "Maria"와 장바구니 아이콘이 노출된다', () => {
  // 실제 로그인 API를 호출하여 백엔드까지 연동했을때 로그인의 성공 여부 확인
  // 메인 페이지로 이동하여 사용자 계정 정보가 나타나는지 확인 가능
  // -> 통합 테스트에서 검증할 수 없던 로그인 워크플로우를 검증할 수 있음
  const username = 'maria@mail.com';
  const password = '12345';

  cy.findByLabelText('이메일').type(username);
  cy.findByLabelText('비밀번호').type(password);
  cy.findByLabelText('로그인').click();

  cy.url().should('eq', `${Cypress.env('baseUrl')}/`);
  cy.findByText('Maria').should('exist');
  cy.findByTestId('cart-icon').should('exist');
});

// custom command 적용 (commands.js)
it.only('성공적으로 로그인 되었을 경우 메인 홈 페이지로 이동하며, 사용자 이름 "Maria"와 장바구니 아이콘이 노출된다', () => {
  //   const username = 'maria@mail.com';
  //   const password = '12345';

  //   cy.findByLabelText('이메일').type(username);
  //   cy.findByLabelText('비밀번호').type(password);
  //   cy.findByLabelText('로그인').click();
  cy.login();

  //   cy.url().should('eq', `${Cypress.env('baseUrl')}/`);
  cy.assertUrl('/');

  cy.findByText('Maria').should('exist');
  cy.findByTestId('cart-icon').should('exist');
});
