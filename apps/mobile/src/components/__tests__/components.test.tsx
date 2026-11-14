import { fireEvent, render, screen } from '@testing-library/react-native';

import { priceBreakdown, type FeeConfig } from '@secondhand/shared';

import { Button, Chip, ListingCard, Text } from '..';

// Test-only config; real values come from the server-side fee_config table.
const fees: FeeConfig = { rateBps: 500, minimumPence: 70 };

describe('Text', () => {
  it('renders its children', async () => {
    await render(<Text>Hello</Text>);
    expect(screen.getByText('Hello')).toBeOnTheScreen();
  });
});

describe('Button', () => {
  it('fires onPress and exposes its label', async () => {
    const onPress = jest.fn();
    await render(<Button label="Buy now" onPress={onPress} />);
    await fireEvent.press(screen.getByRole('button', { name: 'Buy now' }));
    expect(onPress).toHaveBeenCalledTimes(1);
  });

  it('does not fire while loading and reports busy', async () => {
    const onPress = jest.fn();
    await render(<Button label="Buy now" loading onPress={onPress} />);
    const button = screen.getByRole('button', { name: 'Buy now' });
    await fireEvent.press(button);
    expect(onPress).not.toHaveBeenCalled();
    expect(button).toBeBusy();
    expect(button).toBeDisabled();
  });

  it('does not fire when disabled', async () => {
    const onPress = jest.fn();
    await render(<Button label="Buy now" disabled onPress={onPress} />);
    await fireEvent.press(screen.getByRole('button', { name: 'Buy now' }));
    expect(onPress).not.toHaveBeenCalled();
  });
});

describe('Chip', () => {
  it('reports selected state', async () => {
    await render(<Chip label="Size M" selected />);
    expect(screen.getByRole('button', { name: 'Size M' })).toBeSelected();
  });
});

describe('ListingCard', () => {
  const price = priceBreakdown(2000, fees); // £20 + £1 fee

  it('shows item price and all-in total from the fee module', async () => {
    await render(<ListingCard title="Wool coat" meta="Arket · M · Good" price={price} />);
    expect(screen.getByText('£20.00')).toBeOnTheScreen();
    expect(screen.getByText('£21.00 incl. fee')).toBeOnTheScreen();
  });

  it('labels the total as "total" once postage is known', async () => {
    await render(
      <ListingCard
        title="Wool coat"
        meta="Arket · M · Good"
        price={priceBreakdown(2000, fees, 299)}
      />,
    );
    expect(screen.getByText('£23.99 total')).toBeOnTheScreen();
  });

  it('keeps the save button separate from the card button', async () => {
    const onPress = jest.fn();
    const onToggleSave = jest.fn();
    await render(
      <ListingCard
        title="Wool coat"
        meta="Arket · M · Good"
        price={price}
        onPress={onPress}
        onToggleSave={onToggleSave}
      />,
    );
    await fireEvent.press(screen.getByRole('button', { name: 'Save Wool coat' }));
    expect(onToggleSave).toHaveBeenCalledTimes(1);
    expect(onPress).not.toHaveBeenCalled();

    await fireEvent.press(screen.getByRole('button', { name: /^Wool coat\./ }));
    expect(onPress).toHaveBeenCalledTimes(1);
  });

  it('labels the save button for removal when saved', async () => {
    await render(
      <ListingCard
        title="Wool coat"
        meta="Arket · M · Good"
        price={price}
        saved
        onToggleSave={() => {}}
      />,
    );
    expect(screen.getByRole('button', { name: 'Remove Wool coat from saved' })).toBeSelected();
  });
});
