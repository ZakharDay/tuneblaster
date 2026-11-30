import React, { PureComponent } from 'react'

import ColumnName from './ColumnName.jsx'
import SC_ToggleButton from './SC_ToggleButton.jsx'

export default class BusColumn extends PureComponent {
  constructor(props) {
    super(props)
  }

  handleEffectToggle = (effectIndex) => {
    const { bus, handleEffectToggle } = this.props
    handleEffectToggle(bus.id, effectIndex)
  }

  render() {
    const { bus } = this.props
    const effectElements = []

    bus.settings.effects.forEach((effect, i) => {
      effectElements.push(
        <SC_ToggleButton
          text={effect}
          isOn={bus.enabledEffects[i]}
          handleClick={() => this.handleEffectToggle(i)}
          key={i}
        />
      )
    })

    return (
      <div className="BusColumn">
        <ColumnName name={bus.name} />
        {effectElements}
      </div>
    )
  }
}
