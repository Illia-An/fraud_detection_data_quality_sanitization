import { fireEvent, render, screen } from '@testing-library/react';
import { ThemeProvider } from '@mui/material';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it } from 'vitest';

import { appTheme } from '../../theme';
import SideMenu from './SideMenu';
import SideMenuMobile from './SideMenuMobile';

function renderSideMenu() {
  return render(
    <ThemeProvider theme={appTheme}>
      <MemoryRouter>
        <SideMenu />
      </MemoryRouter>
    </ThemeProvider>,
  );
}

function renderSideMenuMobile() {
  return render(
    <ThemeProvider theme={appTheme}>
      <MemoryRouter>
        <SideMenuMobile open toggleDrawer={() => () => undefined} />
      </MemoryRouter>
    </ThemeProvider>,
  );
}

describe('SideMenu', () => {
  it('starts expanded and collapses on demand', () => {
    renderSideMenu();

    expect(screen.getByText('Survey Sanitization')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Collapse navigation' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /Sanitization/i })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /^Planner$/i })).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: 'Collapse navigation' }));

    expect(screen.queryByText('Survey Sanitization')).not.toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Expand navigation' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /Sanitization/i })).toBeInTheDocument();
  });

  it('keeps the About PoC label and Info icon in desktop navigation', () => {
    renderSideMenu();

    const aboutItem = screen.getByText('About PoC').closest('li');

    expect(aboutItem).toBeInTheDocument();
    expect(aboutItem?.querySelector('[data-testid="InfoRoundedIcon"]')).toBeInTheDocument();
  });

  it('keeps the About PoC label and Info icon in mobile navigation', () => {
    renderSideMenuMobile();

    const aboutItem = screen.getByText('About PoC').closest('li');

    expect(aboutItem).toBeInTheDocument();
    expect(aboutItem?.querySelector('[data-testid="InfoRoundedIcon"]')).toBeInTheDocument();
  });
});
